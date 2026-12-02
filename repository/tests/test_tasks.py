import pytest
from django.utils import timezone

from repository.models import Observation, Satellite
from repository.tasks import (
    UploadError,
    get_or_create_satellite,
    process_upload_csv,
)
from repository.utils.general_utils import SatCheckerData


def _satchecker_data(**overrides):
    """Build a SatCheckerData namedtuple with all-None defaults."""
    base = SatCheckerData._make([None] * len(SatCheckerData._fields))
    return base._replace(**overrides)


@pytest.mark.django_db
def test_process_upload_valid_data(mocker):
    mocker.patch("celery_progress.backend.ProgressRecorder.set_progress")

    # Mock SatChecker so the test is hermetic: the real add_additional_data
    # makes live HTTP calls whose responses are not idempotent across calls,
    # which made the re-upload assertions flaky in CI.
    mock_satchecker_data = mocker.Mock()
    mock_satchecker_data.alt_deg = 45.0
    mock_satchecker_data.illuminated = True
    mock_satchecker_data.phase_angle = 15.0
    mock_satchecker_data.range_to_sat = 500.0
    mock_satchecker_data.range_rate = 0.1
    mock_satchecker_data.sat_ra_deg = 180.0
    mock_satchecker_data.sat_dec_deg = 45.0
    mock_satchecker_data.ddec_deg_s = 0.01
    mock_satchecker_data.dra_cosdec_deg_s = 0.02
    mock_satchecker_data.az_deg = 270.0
    mock_satchecker_data.satellite_name = "ACS 3"
    mock_satchecker_data.intl_designator = "2024-001A"
    mock_satchecker_data.sat_altitude_km = 400.0
    mock_satchecker_data.solar_elevation_deg = -10.0
    mock_satchecker_data.solar_azimuth_deg = 180.0

    mocker.patch(
        "repository.tasks.add_additional_data", return_value=mock_satchecker_data
    )

    data = [
        [
            "ACS 3",
            "59588",
            "2024-10-03T19:00:27.319Z",
            0.001,
            6.6830102,
            0.096618345,
            52.15,
            4.49,
            8,
            10,
            "WATEC 902H2 Supreme + 1.2/85 mm",
            "CCD",
            "CLEAR",
            "test@example.com",
            "0000-0001-6659-9253",
            342.9184541,
            16.81681335,
            0,
            0,
            0,
            1421.885,
            0,
            0,
            0,
            "5-frame average; lim mag of instrument",
            "",
            "",
        ]
    ]
    result = process_upload_csv(data)
    assert result["status"] == "success"
    assert isinstance(result["obs_ids"], list)
    assert isinstance(result["date_added"], str)
    assert isinstance(result["email"], str)

    # Re-upload same data - should not create duplicate
    result2 = process_upload_csv(data)
    assert result2["obs_ids"][0] == result["obs_ids"][0]
    assert Observation.objects.filter(satellite_id__sat_number="59588").count() == 1

    # Upload with different apparent_mag - should create new record
    data_different_mag = [data[0][:]]
    data_different_mag[0][4] = 5.0
    result3 = process_upload_csv(data_different_mag)
    assert result3["obs_ids"][0] != result["obs_ids"][0]
    assert Observation.objects.filter(satellite_id__sat_number="59588").count() == 2


@pytest.mark.django_db
def test_process_upload_valid_data_zero_altitude(mocker):
    mocker.patch("celery_progress.backend.ProgressRecorder.set_progress")
    data = [
        [
            "ACS 3",
            "59588",
            "2024-10-03T19:00:27.319Z",
            0.001,
            6.6830102,
            0.096618345,
            52.15,
            4.49,
            0,
            10,
            "WATEC 902H2 Supreme + 1.2/85 mm",
            "CCD",
            "CLEAR",
            "test@example.com",
            "0000-0001-6659-9253",
            342.9184541,
            16.81681335,
            0,
            0,
            0,
            1421.885,
            0,
            0,
            0,
            "5-frame average; lim mag of instrument",
            "",
            "",
        ]
    ]
    result = process_upload_csv(data)
    assert result["status"] == "success"
    assert isinstance(result["obs_ids"], list)
    assert isinstance(result["date_added"], str)
    assert isinstance(result["email"], str)


@pytest.mark.django_db
def test_process_upload_sample_data(mocker):
    mocker.patch("celery_progress.backend.ProgressRecorder.set_progress")
    data = [
        [
            "SATHUB-SATELLITE",
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
        ]
    ]
    with pytest.raises(
        UploadError, match="File contains sample data. Please upload a valid file."
    ):
        process_upload_csv(data)


@pytest.mark.django_db
def test_process_upload_incorrect_number_of_fields(mocker):
    mocker.patch("celery_progress.backend.ProgressRecorder.set_progress")
    # 26 fields instead of 27
    data = [
        [
            "SAT-123",
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
            None,
        ]
    ]
    with pytest.raises(UploadError, match="Incorrect number of fields in csv file."):
        process_upload_csv(data)


@pytest.mark.django_db
def test_process_upload_value_error(mocker):
    mocker.patch("celery_progress.backend.ProgressRecorder.set_progress")
    # Satellite number is "test" instead of an integer
    data = [
        [
            "PELICAN 3001",
            "test",
            "2020-05-08T21:42:54.572Z",
            0.001,
            6.0418,
            0.0952,
            52.01,
            4.49085,
            8,
            10,
            "WATEC 902H2 Supreme + 1.2/85 mm",
            "CCD",
            "CLEAR",
            "test@example.com",
            "0000-0001-6659-9253",
            185.4465171,
            25.69768917,
            0,
            0,
            0,
            571.894,
            0,
            0,
            0,
            "5-frame average; lim mag of instrument",
            "",
            "",
        ]
    ]
    with pytest.raises(UploadError):
        process_upload_csv(data)


@pytest.mark.django_db
def test_process_upload_validation_error(mocker):
    mocker.patch("celery_progress.backend.ProgressRecorder.set_progress")
    # ORCID is 0 instead of in the format 0000-0000-0000-0000
    data = [
        [
            "PELICAN 3001",
            58296,
            "2020-05-08T21:42:54.572Z",
            0.001,
            6.0418,
            0.0952,
            52.01,
            4.49085,
            8,
            10,
            "WATEC 902H2 Supreme + 1.2/85 mm",
            "CCD",
            "CLEAR",
            "test@example.com",
            "0",
            185.4465171,
            25.69768917,
            0,
            0,
            0,
            571.894,
            0,
            0,
            0,
            "5-frame average; lim mag of instrument",
            "",
            "",
        ]
    ]
    with pytest.raises(UploadError):
        process_upload_csv(data)


@pytest.mark.django_db
def test_process_upload_general_exception(mocker):
    # Satellite not visible - date changed from May 8 to May 9
    mocker.patch("celery_progress.backend.ProgressRecorder.set_progress")
    data = [
        [
            "PELICAN 3001",
            "58296",
            "2024-05-09T21:42:54.572Z",
            0.001,
            6.0418,
            0.0952,
            52.01,
            4.49085,
            8,
            10,
            "WATEC 902H2 Supreme + 1.2/85 mm",
            "CCD",
            "CLEAR",
            "test@example.com",
            "0000-0001-6659-9253",
            185.4465171,
            25.69768917,
            0,
            0,
            0,
            571.894,
            0,
            0,
            0,
            "5-frame average; lim mag of instrument",
            "",
            "",
        ]
    ]
    with pytest.raises(UploadError):
        process_upload_csv(data)


@pytest.mark.django_db
def test_process_upload_name_id_mismatch(mocker):
    mocker.patch("celery_progress.backend.ProgressRecorder.set_progress")
    data = [
        [
            "PELICAN 3001",
            "58295",
            "2024-05-08T21:42:54.572Z",
            0.001,
            6.0418,
            0.0952,
            52.01,
            4.49085,
            8,
            10,
            "WATEC 902H2 Supreme + 1.2/85 mm",
            "CCD",
            "CLEAR",
            "test@example.com",
            "0000-0001-6659-9253",
            185.4465171,
            25.69768917,
            0,
            0,
            0,
            571.894,
            0,
            0,
            0,
            "5-frame average; lim mag of instrument",
            "",
            "",
        ]
    ]

    with pytest.raises(UploadError):
        process_upload_csv(data)


@pytest.mark.django_db
def test_process_upload_existing_satellite(mocker):
    mocker.patch("celery_progress.backend.ProgressRecorder.set_progress")

    # Create existing satellite with name
    Satellite.objects.create(
        sat_name="ACS3",
        sat_number="59588",
        date_added=timezone.now(),
        intl_designator="2024-001A",
    )

    # Test data with same number but no name (archival case)
    data = [
        [
            "",
            "59588",
            "2024-10-03T19:00:27.319Z",
            0.001,
            6.6830102,
            0.096618345,
            52.15,
            4.49,
            8,
            10,
            "WATEC 902H2 Supreme + 1.2/85 mm",
            "CCD",
            "CLEAR",
            "test@example.com",
            "0000-0001-6659-9253",
            342.9184541,
            16.81681335,
            0,
            0,
            0,
            1421.885,
            0,
            0,
            0,
            "5-frame average",
            "",
            "",
        ]
    ]

    result = process_upload_csv(data)

    # Verify satellite wasn't duplicated
    assert Satellite.objects.count() == 1

    # Verify existing satellite was used and maintained its data
    satellite = Satellite.objects.get(sat_number="59588")
    assert satellite.sat_name == "ACS3"
    assert satellite.intl_designator == "2024-001A"
    assert result["status"] == "success"


@pytest.mark.django_db
def test_process_upload_update_empty_name(mocker):
    mocker.patch("celery_progress.backend.ProgressRecorder.set_progress")

    # Create satellite with empty name
    Satellite.objects.create(sat_name="", sat_number="59588", date_added=timezone.now())

    # Test data with name for existing number
    data = [
        [
            "ACS 3",
            "59588",
            "2024-10-03T19:00:27.319Z",
            0.001,
            6.6830102,
            0.096618345,
            52.15,
            4.49,
            8,
            10,
            "WATEC 902H2 Supreme + 1.2/85 mm",
            "CCD",
            "CLEAR",
            "test@example.com",
            "0000-0001-6659-9253",
            342.9184541,
            16.81681335,
            0,
            0,
            0,
            1421.885,
            0,
            0,
            0,
            "5-frame average",
            "",
            "",
        ]
    ]

    result = process_upload_csv(data)

    # Verify satellite name was updated
    satellite = Satellite.objects.get(sat_number="59588")
    assert satellite.sat_name == "ACS 3"
    assert result["status"] == "success"


@pytest.mark.django_db
def test_process_upload_new_satellites(mocker):
    mocker.patch("celery_progress.backend.ProgressRecorder.set_progress")

    data = [
        [
            "ACS 3",
            "59588",
            "2024-10-03T19:00:27.319Z",
            0.001,
            6.6830102,
            0.096618345,
            52.15,
            4.49,
            8,
            10,
            "WATEC 902H2 Supreme + 1.2/85 mm",
            "CCD",
            "CLEAR",
            "test@example.com",
            "0000-0001-6659-9253",
            185.4465171,
            16.81681335,
            0,
            0,
            0,
            1421.885,
            0,
            0,
            0,
            "5-frame average",
            "",
            "",
        ]
    ]

    result = process_upload_csv(data)

    # Verify satellite name was updated
    satellite = Satellite.objects.get(sat_number="59588")
    assert satellite.sat_name == "ACS 3"
    assert result["status"] == "success"

    # No name
    data = [
        [
            "",
            "58296",
            "2024-05-08T21:42:54.572Z",
            0.001,
            6.0418,
            0.0952,
            52.01,
            4.49085,
            8,
            10,
            "WATEC 902H2 Supreme + 1.2/85 mm",
            "CCD",
            "CLEAR",
            "test@example.com",
            "0000-0001-6659-9253",
            185.2311116,
            26.15498563,
            0,
            0,
            0,
            571.894,
            0,
            0,
            0,
            "5-frame average",
            "",
            "",
        ]
    ]
    result = process_upload_csv(data)
    assert result["status"] == "success"
    assert Satellite.objects.count() == 2
    assert Satellite.objects.get(sat_number="58296").sat_name == "PELICAN 3001"

    data = [
        [
            "",
            "58013",
            "2024-05-08T02:22:45.000Z",
            1,
            4,
            0.2,
            36.062,
            -91.688,
            185,
            0,
            "none",
            "VISUAL",
            "CLEAR",
            "test@example.com",
            "0009-0001-8403-8334",
            185.2311116,
            26.15498563,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            "test obs",
            "",
            "",
        ]
    ]
    result = process_upload_csv(data)
    assert result["status"] == "success"
    assert Satellite.objects.count() == 3
    assert Satellite.objects.get(sat_number="58013").sat_name == "KUIPER-P2"


@pytest.mark.django_db
def test_process_upload_discrepant_flag_low_altitude(mocker):
    mocker.patch("celery_progress.backend.ProgressRecorder.set_progress")

    mock_satchecker_data = mocker.Mock()
    mock_satchecker_data.alt_deg = -5.0
    mock_satchecker_data.illuminated = True
    mock_satchecker_data.phase_angle = 15.0
    mock_satchecker_data.range_to_sat = 500.0
    mock_satchecker_data.range_rate = 0.1
    mock_satchecker_data.sat_ra_deg = 180.0
    mock_satchecker_data.sat_dec_deg = 45.0
    mock_satchecker_data.ddec_deg_s = 0.01
    mock_satchecker_data.dra_cosdec_deg_s = 0.02
    mock_satchecker_data.az_deg = 270.0
    mock_satchecker_data.satellite_name = "TEST SAT"
    mock_satchecker_data.intl_designator = "2024-001A"
    mock_satchecker_data.sat_altitude_km = 400.0
    mock_satchecker_data.solar_elevation_deg = -10.0
    mock_satchecker_data.solar_azimuth_deg = 180.0

    mocker.patch(
        "repository.tasks.add_additional_data", return_value=mock_satchecker_data
    )

    data = [
        [
            "TEST SAT",
            "99999",
            "2024-10-03T19:00:27.319Z",
            0.001,
            6.6830102,
            0.096618345,
            52.15,
            4.49,
            8,
            10,
            "WATEC 902H2 Supreme + 1.2/85 mm",
            "CCD",
            "CLEAR",
            "test@example.com",
            "0000-0001-6659-9253",
            342.9184541,
            16.81681335,
            0,
            0,
            0,
            1421.885,
            0,
            0,
            0,
            "5-frame average; lim mag of instrument",
            "",
            "",
        ]
    ]

    result = process_upload_csv(data)
    assert result["status"] == "success"

    observation = Observation.objects.get(satellite_id__sat_number="99999")
    assert observation.potentially_discrepant is True
    assert observation.alt_deg_satchecker == -5.0
    assert observation.illuminated is True


@pytest.mark.django_db
def test_process_upload_discrepant_flag_not_illuminated(mocker):
    mocker.patch("celery_progress.backend.ProgressRecorder.set_progress")

    mock_satchecker_data = mocker.Mock()
    mock_satchecker_data.alt_deg = 10.0
    mock_satchecker_data.illuminated = False
    mock_satchecker_data.phase_angle = 15.0
    mock_satchecker_data.range_to_sat = 500.0
    mock_satchecker_data.range_rate = 0.1
    mock_satchecker_data.sat_ra_deg = 180.0
    mock_satchecker_data.sat_dec_deg = 45.0
    mock_satchecker_data.ddec_deg_s = 0.01
    mock_satchecker_data.dra_cosdec_deg_s = 0.02
    mock_satchecker_data.az_deg = 270.0
    mock_satchecker_data.satellite_name = "TEST SAT 2"
    mock_satchecker_data.intl_designator = "2024-002A"
    mock_satchecker_data.sat_altitude_km = 400.0
    mock_satchecker_data.solar_elevation_deg = -10.0
    mock_satchecker_data.solar_azimuth_deg = 180.0

    mocker.patch(
        "repository.tasks.add_additional_data", return_value=mock_satchecker_data
    )

    data = [
        [
            "TEST SAT 2",
            "99998",
            "2024-10-03T19:00:27.319Z",
            0.001,
            6.6830102,
            0.096618345,
            52.15,
            4.49,
            8,
            10,
            "WATEC 902H2 Supreme + 1.2/85 mm",
            "CCD",
            "CLEAR",
            "test@example.com",
            "0000-0001-6659-9253",
            342.9184541,
            16.81681335,
            0,
            0,
            0,
            1421.885,
            0,
            0,
            0,
            "5-frame average; lim mag of instrument",
            "",
            "",
        ]
    ]

    result = process_upload_csv(data)
    assert result["status"] == "success"

    observation = Observation.objects.get(satellite_id__sat_number="99998")
    assert observation.potentially_discrepant is True
    assert observation.alt_deg_satchecker == 10.0
    assert observation.illuminated is False


@pytest.mark.django_db
def test_process_upload_discrepant_flag_both_conditions(mocker):
    mocker.patch("celery_progress.backend.ProgressRecorder.set_progress")

    mock_satchecker_data = mocker.Mock()
    mock_satchecker_data.alt_deg = -8.0
    mock_satchecker_data.illuminated = False
    mock_satchecker_data.phase_angle = 15.0
    mock_satchecker_data.range_to_sat = 500.0
    mock_satchecker_data.range_rate = 0.1
    mock_satchecker_data.sat_ra_deg = 180.0
    mock_satchecker_data.sat_dec_deg = 45.0
    mock_satchecker_data.ddec_deg_s = 0.01
    mock_satchecker_data.dra_cosdec_deg_s = 0.02
    mock_satchecker_data.az_deg = 270.0
    mock_satchecker_data.satellite_name = "TEST SAT 3"
    mock_satchecker_data.intl_designator = "2024-003A"
    mock_satchecker_data.sat_altitude_km = 400.0
    mock_satchecker_data.solar_elevation_deg = -10.0
    mock_satchecker_data.solar_azimuth_deg = 180.0

    mocker.patch(
        "repository.tasks.add_additional_data", return_value=mock_satchecker_data
    )

    data = [
        [
            "TEST SAT 3",
            "99997",
            "2024-10-03T19:00:27.319Z",
            0.001,
            6.6830102,
            0.096618345,
            52.15,
            4.49,
            8,
            10,
            "WATEC 902H2 Supreme + 1.2/85 mm",
            "CCD",
            "CLEAR",
            "test@example.com",
            "0000-0001-6659-9253",
            342.9184541,
            16.81681335,
            0,
            0,
            0,
            1421.885,
            0,
            0,
            0,
            "5-frame average; lim mag of instrument",
            "",
            "",
        ]
    ]

    result = process_upload_csv(data)
    assert result["status"] == "success"

    observation = Observation.objects.get(satellite_id__sat_number="99997")
    assert observation.potentially_discrepant is True
    assert observation.alt_deg_satchecker == -8.0
    assert observation.illuminated is False


@pytest.mark.django_db
def test_process_upload_discrepant_flag_false(mocker):
    mocker.patch("celery_progress.backend.ProgressRecorder.set_progress")

    mock_satchecker_data = mocker.Mock()
    mock_satchecker_data.alt_deg = 15.0
    mock_satchecker_data.illuminated = True
    mock_satchecker_data.phase_angle = 15.0
    mock_satchecker_data.range_to_sat = 500.0
    mock_satchecker_data.range_rate = 0.1
    mock_satchecker_data.sat_ra_deg = 180.0
    mock_satchecker_data.sat_dec_deg = 45.0
    mock_satchecker_data.ddec_deg_s = 0.01
    mock_satchecker_data.dra_cosdec_deg_s = 0.02
    mock_satchecker_data.az_deg = 270.0
    mock_satchecker_data.satellite_name = "TEST SAT 4"
    mock_satchecker_data.intl_designator = "2024-004A"
    mock_satchecker_data.sat_altitude_km = 400.0
    mock_satchecker_data.solar_elevation_deg = -10.0
    mock_satchecker_data.solar_azimuth_deg = 180.0

    mocker.patch(
        "repository.tasks.add_additional_data", return_value=mock_satchecker_data
    )

    data = [
        [
            "TEST SAT 4",
            "99996",
            "2024-10-03T19:00:27.319Z",
            0.001,
            6.6830102,
            0.096618345,
            52.15,
            4.49,
            8,
            10,
            "WATEC 902H2 Supreme + 1.2/85 mm",
            "CCD",
            "CLEAR",
            "test@example.com",
            "0000-0001-6659-9253",
            342.9184541,
            16.81681335,
            0,
            0,
            0,
            1421.885,
            0,
            0,
            0,
            "5-frame average; lim mag of instrument",
            "",
            "",
        ]
    ]

    result = process_upload_csv(data)
    assert result["status"] == "success"

    observation = Observation.objects.get(satellite_id__sat_number="99996")
    assert observation.potentially_discrepant is False
    assert observation.alt_deg_satchecker == 15.0
    assert observation.illuminated is True


@pytest.mark.django_db
def test_process_upload_different_satchecker_values(mocker):
    """Test that re-uploading the same observation does not create a duplicate
    if SatChecker values are different."""
    mocker.patch("celery_progress.backend.ProgressRecorder.set_progress")

    def make_mock_satchecker(solar_azimuth):
        mock = mocker.Mock()
        mock.alt_deg = 15.0
        mock.illuminated = True
        mock.phase_angle = 15.0
        mock.range_to_sat = 500.0
        mock.range_rate = 0.1
        mock.sat_ra_deg = 180.0
        mock.sat_dec_deg = 45.0
        mock.ddec_deg_s = 0.01
        mock.dra_cosdec_deg_s = 0.02
        mock.az_deg = 270.0
        mock.satellite_name = "Duplicate_Test"
        mock.intl_designator = "2024-888A"
        mock.sat_altitude_km = 400.0
        mock.solar_elevation_deg = -10.0
        mock.solar_azimuth_deg = solar_azimuth
        return mock

    data = [
        [
            "Duplicate_Test",
            "88888",
            "2024-10-03T19:00:27.319Z",
            0.001,
            6.5,
            0.1,
            52.15,
            4.49,
            8,
            10,
            "Test Instrument",
            "CCD",
            "CLEAR",
            "test@example.com",
            "0000-0000-0000-0000",
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            "",
            "",
            "",
        ]
    ]

    # Original upload
    mocker.patch(
        "repository.tasks.add_additional_data",
        return_value=make_mock_satchecker(180.12345678),
    )
    result1 = process_upload_csv(data)
    assert result1["status"] == "success"
    first_obs_id = result1["obs_ids"][0]
    assert Observation.objects.filter(satellite_id__sat_number="88888").count() == 1

    # Re-upload with slightly different solar azimuth value from SatChecker
    mocker.patch(
        "repository.tasks.add_additional_data",
        return_value=make_mock_satchecker(180.1234568),
    )
    result2 = process_upload_csv(data)
    assert result2["status"] == "success"

    # only one observation should be created
    assert result2["obs_ids"][0] == first_obs_id
    assert Observation.objects.filter(satellite_id__sat_number="88888").count() == 1


@pytest.mark.django_db
def test_get_or_create_satellite_stores_generation_on_create(mocker):
    mocker.patch(
        "repository.tasks.get_satellite_metadata",
        return_value={"generation": "v2 mini"},
    )
    additional = _satchecker_data(
        satellite_name="STARLINK-1234", intl_designator="2024-001A"
    )
    satellite = get_or_create_satellite(70001, "STARLINK-1234", additional)
    assert satellite.generation == "v2 mini"


@pytest.mark.django_db
def test_get_or_create_satellite_generation_none_when_unclassified(mocker):
    # SatChecker returns no metadata (e.g. a brand-new satellite): stays None,
    # and the upload must not fail.
    mocker.patch("repository.tasks.get_satellite_metadata", return_value=None)
    additional = _satchecker_data(satellite_name="STARLINK-9999")
    satellite = get_or_create_satellite(70002, "STARLINK-9999", additional)
    assert satellite.generation is None


@pytest.mark.django_db
def test_get_or_create_satellite_generation_lookup_error_is_safe(mocker):
    # A SatChecker failure must never break satellite creation.
    mocker.patch(
        "repository.tasks.get_satellite_metadata",
        side_effect=Exception("SatChecker down"),
    )
    additional = _satchecker_data(satellite_name="STARLINK-8888")
    satellite = get_or_create_satellite(70003, "STARLINK-8888", additional)
    assert satellite.generation is None


@pytest.mark.django_db
def test_get_or_create_satellite_existing_not_refetched(mocker):
    # Existing satellites keep their stored generation; no metadata call on the
    # update path (generation is fetched only when a satellite is created).
    Satellite.objects.create(sat_number=70004, sat_name="STARLINK-7", generation="v1.5")
    fetch = mocker.patch("repository.tasks.get_satellite_metadata")
    additional = _satchecker_data(satellite_name="STARLINK-7")
    satellite = get_or_create_satellite(70004, "STARLINK-7", additional)
    assert satellite.generation == "v1.5"
    fetch.assert_not_called()
