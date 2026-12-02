window.BENCHMARK_DATA = {
  "lastUpdate": 1796241114367,
  "repoUrl": "https://github.com/iausathub/score",
  "entries": {
    "Benchmark": [
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3ba4c23dc759571892d4a623ade0623c8757ba79",
          "message": "Ignore score/settings to fix failing test",
          "timestamp": "2025-04-15T19:32:47-07:00",
          "tree_id": "0285a1ae5cd275014b2d76b562423642264a40d4",
          "url": "https://github.com/iausathub/score/commit/3ba4c23dc759571892d4a623ade0623c8757ba79"
        },
        "date": 1744770845712,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 56.32946144398008,
            "unit": "iter/sec",
            "range": "stddev: 0.010637784552795189",
            "extra": "mean: 17.752699464284863 msec\nrounds: 56"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 193.54912002242853,
            "unit": "iter/sec",
            "range": "stddev: 0.00012209831474394912",
            "extra": "mean: 5.166647101697594 msec\nrounds: 59"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 1.1868940439308067,
            "unit": "iter/sec",
            "range": "stddev: 0.0410754224324007",
            "extra": "mean: 842.5351909999961 msec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 1.167008613922346,
            "unit": "iter/sec",
            "range": "stddev: 0.03762168411271601",
            "extra": "mean: 856.891704200001 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3f1b4daef0014d95b051a8b79599abaca3bf3af3",
          "message": "Update .lighthouserc.json to use production URL",
          "timestamp": "2025-04-21T11:34:20-07:00",
          "tree_id": "6633aa69a9e9adfac3768d23281aec58abb75b4d",
          "url": "https://github.com/iausathub/score/commit/3f1b4daef0014d95b051a8b79599abaca3bf3af3"
        },
        "date": 1745260536562,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 56.55813730412275,
            "unit": "iter/sec",
            "range": "stddev: 0.009446649823477468",
            "extra": "mean: 17.68092175000088 msec\nrounds: 56"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 200.96388237604654,
            "unit": "iter/sec",
            "range": "stddev: 0.00015923519667272696",
            "extra": "mean: 4.976018517241747 msec\nrounds: 58"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 2.1106785886033825,
            "unit": "iter/sec",
            "range": "stddev: 0.041291980584570766",
            "extra": "mean: 473.7812783999914 msec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 2.3947045316299356,
            "unit": "iter/sec",
            "range": "stddev: 0.01589213936583098",
            "extra": "mean: 417.5880518000099 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ee25a6f0234916d6e11fc60db2a97396839dcf74",
          "message": "Merge pull request #94 from iausathub/develop\n\nFix email validation/whitespace issue and extend SatChecker request timeout",
          "timestamp": "2025-05-10T18:49:45-07:00",
          "tree_id": "eabc5a187c8bf5693e75cf0537d2b8e06c6ac642",
          "url": "https://github.com/iausathub/score/commit/ee25a6f0234916d6e11fc60db2a97396839dcf74"
        },
        "date": 1746928268628,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 56.78457608423396,
            "unit": "iter/sec",
            "range": "stddev: 0.00951796508868403",
            "extra": "mean: 17.610415872729327 msec\nrounds: 55"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 173.27907904675465,
            "unit": "iter/sec",
            "range": "stddev: 0.005992003387583782",
            "extra": "mean: 5.7710371355919845 msec\nrounds: 59"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 1.0715688087866992,
            "unit": "iter/sec",
            "range": "stddev: 0.048446895012090534",
            "extra": "mean: 933.2111869999892 msec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 1.0922888066577545,
            "unit": "iter/sec",
            "range": "stddev: 0.05085526705609698",
            "extra": "mean: 915.5087865999974 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ee25a6f0234916d6e11fc60db2a97396839dcf74",
          "message": "Merge pull request #94 from iausathub/develop\n\nFix email validation/whitespace issue and extend SatChecker request timeout",
          "timestamp": "2025-05-10T18:49:45-07:00",
          "tree_id": "eabc5a187c8bf5693e75cf0537d2b8e06c6ac642",
          "url": "https://github.com/iausathub/score/commit/ee25a6f0234916d6e11fc60db2a97396839dcf74"
        },
        "date": 1746940666011,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 57.289551476117374,
            "unit": "iter/sec",
            "range": "stddev: 0.009956554518663034",
            "extra": "mean: 17.455189894738062 msec\nrounds: 57"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 192.78109304994743,
            "unit": "iter/sec",
            "range": "stddev: 0.00016108648134009727",
            "extra": "mean: 5.187230677963379 msec\nrounds: 59"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 2.2251554785446994,
            "unit": "iter/sec",
            "range": "stddev: 0.08677516897133765",
            "extra": "mean: 449.4067985999891 msec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 2.37108008191996,
            "unit": "iter/sec",
            "range": "stddev: 0.04731569203347423",
            "extra": "mean: 421.748724400004 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "04f48100d812b9f8050e4dc9d1ad1c07eacda479",
          "message": "Merge pull request #95 from iausathub/develop\n\nAdd NSF logo to About page",
          "timestamp": "2025-05-26T10:22:39-07:00",
          "tree_id": "1fcb64601890a6eeccd5bd5b201e533c3f8e2a7e",
          "url": "https://github.com/iausathub/score/commit/04f48100d812b9f8050e4dc9d1ad1c07eacda479"
        },
        "date": 1748280242119,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 59.58877133425775,
            "unit": "iter/sec",
            "range": "stddev: 0.009177794977219033",
            "extra": "mean: 16.78168516666658 msec\nrounds: 54"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 174.71009676643618,
            "unit": "iter/sec",
            "range": "stddev: 0.005724543925171093",
            "extra": "mean: 5.723767649999445 msec\nrounds: 60"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 1.4511852562980183,
            "unit": "iter/sec",
            "range": "stddev: 0.07459116034260246",
            "extra": "mean: 689.0918962000796 msec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 1.4669836842271822,
            "unit": "iter/sec",
            "range": "stddev: 0.029819880895161938",
            "extra": "mean: 681.6708397999719 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5837ddea09bfbf8eacb89e4d30824f293a2c447a",
          "message": "Merge pull request #98 from iausathub/develop\n\nUpdate workflow permissions",
          "timestamp": "2025-06-16T12:45:13-07:00",
          "tree_id": "72fd847a8d2811230a572eec26ba5071b265cf0f",
          "url": "https://github.com/iausathub/score/commit/5837ddea09bfbf8eacb89e4d30824f293a2c447a"
        },
        "date": 1750103198172,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 55.18022125230226,
            "unit": "iter/sec",
            "range": "stddev: 0.011447759494589862",
            "extra": "mean: 18.122435490565877 msec\nrounds: 53"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 188.63808029275648,
            "unit": "iter/sec",
            "range": "stddev: 0.00016173139341275547",
            "extra": "mean: 5.301156576912001 msec\nrounds: 52"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 1.1069462970051762,
            "unit": "iter/sec",
            "range": "stddev: 0.030216053381057113",
            "extra": "mean: 903.3861919999936 msec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 1.1325676146376167,
            "unit": "iter/sec",
            "range": "stddev: 0.027250798423275147",
            "extra": "mean: 882.949492000057 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "805667420d60105097dc175894f52c9f9b22ca4d",
          "message": "Merge pull request #100 from iausathub/develop\n\nAdd potentially discrepant flag",
          "timestamp": "2025-07-03T10:10:02-07:00",
          "tree_id": "e2770e58d7e4a3cf263a666aa4c1859c7d6e9bfd",
          "url": "https://github.com/iausathub/score/commit/805667420d60105097dc175894f52c9f9b22ca4d"
        },
        "date": 1751562683544,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 59.16708314218009,
            "unit": "iter/sec",
            "range": "stddev: 0.0075912039221354335",
            "extra": "mean: 16.90128948214285 msec\nrounds: 56"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 193.77986803446458,
            "unit": "iter/sec",
            "range": "stddev: 0.00016901210659485655",
            "extra": "mean: 5.160494793102788 msec\nrounds: 58"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 1.599939376377095,
            "unit": "iter/sec",
            "range": "stddev: 0.03290497985250068",
            "extra": "mean: 625.0236820000026 msec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 1.639476853507384,
            "unit": "iter/sec",
            "range": "stddev: 0.02209890045148647",
            "extra": "mean: 609.9506668000032 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c7d3811ec0ad7b8a4bd6c193f0a06d4aa4ee7883",
          "message": "Merge pull request #101 from iausathub/develop\n\nFix ORCID validation to allow 'X' at the end",
          "timestamp": "2025-08-21T11:24:19-07:00",
          "tree_id": "069b354cf7c15ec63f2db2b0f8a652c8186dc9c4",
          "url": "https://github.com/iausathub/score/commit/c7d3811ec0ad7b8a4bd6c193f0a06d4aa4ee7883"
        },
        "date": 1755800737122,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 55.92323998449127,
            "unit": "iter/sec",
            "range": "stddev: 0.009450871169143308",
            "extra": "mean: 17.881653499999675 msec\nrounds: 56"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 198.78214410589268,
            "unit": "iter/sec",
            "range": "stddev: 0.00006115047486208052",
            "extra": "mean: 5.030632929823379 msec\nrounds: 57"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 1.0392948267700448,
            "unit": "iter/sec",
            "range": "stddev: 0.07412221515210661",
            "extra": "mean: 962.1908762000032 msec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 1.0651621373614997,
            "unit": "iter/sec",
            "range": "stddev: 0.07695430654156521",
            "extra": "mean: 938.8242080000026 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dbd2c51d8777c8140f5b53a972c4a1dcb093b2d6",
          "message": "Merge pull request #104 from iausathub/develop\n\nAdd solar position and satellite altitude to reference data",
          "timestamp": "2025-08-29T11:28:38-07:00",
          "tree_id": "84a1cdbfe3353a70957b3dfa8bff66eb5063f860",
          "url": "https://github.com/iausathub/score/commit/dbd2c51d8777c8140f5b53a972c4a1dcb093b2d6"
        },
        "date": 1756492204399,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 55.123344724902836,
            "unit": "iter/sec",
            "range": "stddev: 0.010468995495091178",
            "extra": "mean: 18.141134305085707 msec\nrounds: 59"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 194.92662930347134,
            "unit": "iter/sec",
            "range": "stddev: 0.00013920357394079982",
            "extra": "mean: 5.13013539285672 msec\nrounds: 56"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 1.3110425371186167,
            "unit": "iter/sec",
            "range": "stddev: 0.054092918209789106",
            "extra": "mean: 762.751757999996 msec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 1.3046655440261352,
            "unit": "iter/sec",
            "range": "stddev: 0.03431786604414582",
            "extra": "mean: 766.4799646000063 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2f70eff8f5b461c0aef17a81de45c00f599577d5",
          "message": "Merge pull request #105 from iausathub/develop\n\nFix bug when observer altitude is zero; update IAU CPS to shorter name",
          "timestamp": "2025-09-22T21:46:07-07:00",
          "tree_id": "1123a149564f15fa203680c17b9676da178108d4",
          "url": "https://github.com/iausathub/score/commit/2f70eff8f5b461c0aef17a81de45c00f599577d5"
        },
        "date": 1758602849394,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 54.65432125098914,
            "unit": "iter/sec",
            "range": "stddev: 0.009492393682944956",
            "extra": "mean: 18.296814910713064 msec\nrounds: 56"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 196.34662174095294,
            "unit": "iter/sec",
            "range": "stddev: 0.00013164527664385017",
            "extra": "mean: 5.09303389655125 msec\nrounds: 58"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 1.0878643315167027,
            "unit": "iter/sec",
            "range": "stddev: 0.05088220396626306",
            "extra": "mean: 919.2322710000042 msec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 1.0973784204999464,
            "unit": "iter/sec",
            "range": "stddev: 0.025396376125370844",
            "extra": "mean: 911.2626796000029 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "017a74652c703e34a6f0584de2e23d8291f01bf2",
          "message": "Merge pull request #109 from iausathub/develop\n\nAdd data visualization page and filterable all-sky plot and graphs",
          "timestamp": "2025-10-28T09:48:13-07:00",
          "tree_id": "e842d42cb66473fae627adb2417330b60aa634e8",
          "url": "https://github.com/iausathub/score/commit/017a74652c703e34a6f0584de2e23d8291f01bf2"
        },
        "date": 1761670179689,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 56.76889978622002,
            "unit": "iter/sec",
            "range": "stddev: 0.008025303787123792",
            "extra": "mean: 17.615278854545252 msec\nrounds: 55"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 186.20654879488595,
            "unit": "iter/sec",
            "range": "stddev: 0.00008083372450296064",
            "extra": "mean: 5.370380400001615 msec\nrounds: 55"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 1.2240961374925048,
            "unit": "iter/sec",
            "range": "stddev: 0.036485198509882716",
            "extra": "mean: 816.9292994000017 msec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 1.334660528660765,
            "unit": "iter/sec",
            "range": "stddev: 0.07362720320488689",
            "extra": "mean: 749.2541950000032 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aec585de67c96d7e52bbb02b3310cb877170f649",
          "message": "Fix for search results and downloaded results being out of sync (#111)\n\n* Update obs_id field used with download results button after each search\n\n* Update tests",
          "timestamp": "2025-11-04T10:13:23-08:00",
          "tree_id": "9bb915f1a4bba2edcf2974b6994b0abf2c545c10",
          "url": "https://github.com/iausathub/score/commit/aec585de67c96d7e52bbb02b3310cb877170f649"
        },
        "date": 1762280092745,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 56.50780627089959,
            "unit": "iter/sec",
            "range": "stddev: 0.008706381800064392",
            "extra": "mean: 17.69666999999928 msec\nrounds: 53"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 172.22818726731555,
            "unit": "iter/sec",
            "range": "stddev: 0.005730813933430236",
            "extra": "mean: 5.806250509087104 msec\nrounds: 55"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 0.9824665938505941,
            "unit": "iter/sec",
            "range": "stddev: 0.09646835531498349",
            "extra": "mean: 1.0178463127999975 sec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 1.0159614466022424,
            "unit": "iter/sec",
            "range": "stddev: 0.08455317862583188",
            "extra": "mean: 984.2893186000083 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "62d95ee18adb83310ab7bd5b3db719d985add315",
          "message": "Add PlanetLabs satellites to constellation visualizations (#114)\n\n* Add PlanetLabs satellites as a constellation set for visualizations",
          "timestamp": "2025-12-03T13:40:08-08:00",
          "tree_id": "ac1447b90766fb1da668ebdf4df67bd02301ae15",
          "url": "https://github.com/iausathub/score/commit/62d95ee18adb83310ab7bd5b3db719d985add315"
        },
        "date": 1764798082904,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 53.56770614727396,
            "unit": "iter/sec",
            "range": "stddev: 0.010994985765774627",
            "extra": "mean: 18.667963814815874 msec\nrounds: 54"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 168.26702084531792,
            "unit": "iter/sec",
            "range": "stddev: 0.006031470134573298",
            "extra": "mean: 5.942935192982739 msec\nrounds: 57"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 2.4364573934058935,
            "unit": "iter/sec",
            "range": "stddev: 0.03210647375389313",
            "extra": "mean: 410.43196680000733 msec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 7.61724497988685,
            "unit": "iter/sec",
            "range": "stddev: 0.014218679220657397",
            "extra": "mean: 131.28106062499967 msec\nrounds: 8"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "distinct": true,
          "id": "7aa17275348628015cf00c02e61eff12f4039485",
          "message": "Add space to Planet Labs name",
          "timestamp": "2025-12-03T14:06:27-08:00",
          "tree_id": "9b3bb9f7b29456c21bf42419e63dc38507c3dd2f",
          "url": "https://github.com/iausathub/score/commit/7aa17275348628015cf00c02e61eff12f4039485"
        },
        "date": 1764799674530,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 55.397141161186184,
            "unit": "iter/sec",
            "range": "stddev: 0.009432870597958935",
            "extra": "mean: 18.051473037035468 msec\nrounds: 54"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 167.0254882067451,
            "unit": "iter/sec",
            "range": "stddev: 0.00669232451208484",
            "extra": "mean: 5.987110175437381 msec\nrounds: 57"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 1.315608735702322,
            "unit": "iter/sec",
            "range": "stddev: 0.08693691742978843",
            "extra": "mean: 760.1044085999945 msec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 3.475500432493763,
            "unit": "iter/sec",
            "range": "stddev: 0.04800296909847238",
            "extra": "mean: 287.72834859999534 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "distinct": true,
          "id": "7aa17275348628015cf00c02e61eff12f4039485",
          "message": "Add space to Planet Labs name",
          "timestamp": "2025-12-03T14:06:27-08:00",
          "tree_id": "9b3bb9f7b29456c21bf42419e63dc38507c3dd2f",
          "url": "https://github.com/iausathub/score/commit/7aa17275348628015cf00c02e61eff12f4039485"
        },
        "date": 1764799904345,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 56.938508931466,
            "unit": "iter/sec",
            "range": "stddev: 0.007408408402404527",
            "extra": "mean: 17.56280624074033 msec\nrounds: 54"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 173.00741582510278,
            "unit": "iter/sec",
            "range": "stddev: 0.005554743049089893",
            "extra": "mean: 5.780099050846024 msec\nrounds: 59"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 1.7653244229548082,
            "unit": "iter/sec",
            "range": "stddev: 0.07765449069106281",
            "extra": "mean: 566.4681160000015 msec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 5.049623610650373,
            "unit": "iter/sec",
            "range": "stddev: 0.06397129132332828",
            "extra": "mean: 198.03456199999894 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eb63a96f3f95152691e4cff84339fdfa89f72e4b",
          "message": "Search location fix for missing results (#115)\n\n* Make sure filter_observations always returns a QuerySet when adding location to the search\n\n* Fix comment",
          "timestamp": "2025-12-05T10:46:23-08:00",
          "tree_id": "1f00ffe7641ec649e380ba3e748152a9802504f4",
          "url": "https://github.com/iausathub/score/commit/eb63a96f3f95152691e4cff84339fdfa89f72e4b"
        },
        "date": 1764960467126,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 60.503215163043755,
            "unit": "iter/sec",
            "range": "stddev: 0.009198349252403181",
            "extra": "mean: 16.52804726666517 msec\nrounds: 60"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 211.14420700257529,
            "unit": "iter/sec",
            "range": "stddev: 0.00022748537230366002",
            "extra": "mean: 4.73609962686688 msec\nrounds: 67"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 1.3250246215744013,
            "unit": "iter/sec",
            "range": "stddev: 0.058109380402374206",
            "extra": "mean: 754.702956999995 msec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 3.607380935730002,
            "unit": "iter/sec",
            "range": "stddev: 0.01834347277291046",
            "extra": "mean: 277.2094263999975 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0a574a2e12276b7dffeeaa622d98e2cad23ffbf9",
          "message": "Remove SatChecker reference data from fields used to check for duplicate observations (#116)",
          "timestamp": "2025-12-23T09:09:36-08:00",
          "tree_id": "5380d5470f08e5a7ff43b49ab89f82876b20f793",
          "url": "https://github.com/iausathub/score/commit/0a574a2e12276b7dffeeaa622d98e2cad23ffbf9"
        },
        "date": 1766509853246,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 55.45433570883138,
            "unit": "iter/sec",
            "range": "stddev: 0.009570527694233744",
            "extra": "mean: 18.03285509090942 msec\nrounds: 55"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 199.36516425716601,
            "unit": "iter/sec",
            "range": "stddev: 0.00011841109156037602",
            "extra": "mean: 5.01592143103835 msec\nrounds: 58"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 1.7044264559450315,
            "unit": "iter/sec",
            "range": "stddev: 0.09131448195435055",
            "extra": "mean: 586.7076262000069 msec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 1.9616704602764705,
            "unit": "iter/sec",
            "range": "stddev: 0.0803061403619983",
            "extra": "mean: 509.7696173999907 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "distinct": true,
          "id": "b05bdf2e6f5b243e91d3ccdd595ac300a67cd6b7",
          "message": "Move magnitude color bar down to avoid overlapping legend, and fix for Planet Labs satellites showing up as Other in all-sky plot legend",
          "timestamp": "2025-12-23T11:05:30-08:00",
          "tree_id": "7fcb1bcf78599f2561c3e689e6d5c264cab4847f",
          "url": "https://github.com/iausathub/score/commit/b05bdf2e6f5b243e91d3ccdd595ac300a67cd6b7"
        },
        "date": 1766516814387,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 53.45862438257528,
            "unit": "iter/sec",
            "range": "stddev: 0.011839340164588905",
            "extra": "mean: 18.70605560000058 msec\nrounds: 55"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 197.6114900277926,
            "unit": "iter/sec",
            "range": "stddev: 0.0001400583090138505",
            "extra": "mean: 5.060434491230026 msec\nrounds: 57"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 0.9393103899777193,
            "unit": "iter/sec",
            "range": "stddev: 0.05014438279194297",
            "extra": "mean: 1.0646108151999898 sec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 0.9956878856582289,
            "unit": "iter/sec",
            "range": "stddev: 0.053426428846998504",
            "extra": "mean: 1.0043307891999915 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "distinct": true,
          "id": "8f4e54146827c29b367bb9e75c9c87ca4e180ed0",
          "message": "Make data visualization satellite selector and graph colors match, and match the ones on the main visualization page",
          "timestamp": "2025-12-27T17:53:48-08:00",
          "tree_id": "603851814936a9e1299228a665db7ef9c1e2d4a1",
          "url": "https://github.com/iausathub/score/commit/8f4e54146827c29b367bb9e75c9c87ca4e180ed0"
        },
        "date": 1766886909309,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 53.91153209233321,
            "unit": "iter/sec",
            "range": "stddev: 0.010130427523575592",
            "extra": "mean: 18.54890709259236 msec\nrounds: 54"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 196.1733320457917,
            "unit": "iter/sec",
            "range": "stddev: 0.00011941368749539765",
            "extra": "mean: 5.097532827584206 msec\nrounds: 58"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 2.422405950430543,
            "unit": "iter/sec",
            "range": "stddev: 0.01753086963046279",
            "extra": "mean: 412.8127243999984 msec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 2.480980543888113,
            "unit": "iter/sec",
            "range": "stddev: 0.027410708646820818",
            "extra": "mean: 403.0664417999958 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "distinct": true,
          "id": "3d58255c3e231dc3a74a341ff5d8c77c7be50abe",
          "message": "Reverse color scale for magnitudes in the overview all-sky plot for dark mode for better visibility",
          "timestamp": "2026-01-01T17:53:01-08:00",
          "tree_id": "7057ccd6e5f541c4449bc4909d9572eb65a55c4e",
          "url": "https://github.com/iausathub/score/commit/3d58255c3e231dc3a74a341ff5d8c77c7be50abe"
        },
        "date": 1767318862926,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 56.95976008447595,
            "unit": "iter/sec",
            "range": "stddev: 0.009398958087896502",
            "extra": "mean: 17.556253722222824 msec\nrounds: 54"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 167.6074068547673,
            "unit": "iter/sec",
            "range": "stddev: 0.0059863417422800535",
            "extra": "mean: 5.966323438596632 msec\nrounds: 57"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 2.380441923520468,
            "unit": "iter/sec",
            "range": "stddev: 0.027425659396910933",
            "extra": "mean: 420.09006400000146 msec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 2.167725268870805,
            "unit": "iter/sec",
            "range": "stddev: 0.060006127164284766",
            "extra": "mean: 461.31307059999926 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "73515323ca068ad14a3addb15e43ac31ce382115",
          "message": "Add data upload API endpoints (#117)\n\n* Upload observations via API (#113)\n\n* Update obs_id field used with download results button after each search\n\n* Update tests\n\n* Add reset button to all sky plot, security improvements for the modal dialog\n\n* Add upload observation endpoint to API; split API code into files for each route and separate data schemas; make routes consistent for existing data query endpoints\n\n* Update observation summary with created vs. duplicate if observation was created or not; update documentation; update order of endpoints for observation endpoints; add tests\n\n* Update requirements.txt\n\n* Update package versions; change api upload test to use mocks to avoid Redis, and clean up comments\n\n* Update API documentation and fix formatting errors\n\n* Allow notification email to be null\n\n* Add API key for upload authentication; add page to request API key with email and ORCID ID verification and admin pages to manage/add/revoke keys\n\n* Fix formatting\n\n* Add default SCORE_URL\n\n* Add orcid_id to admin view\n\n* Add missing orcid_id to session to view API key after request\n\n* Fix for missing satellite names in API upload data\n\n* Add PlanetLabs satellites as a constellation set for visualizations\n\n* Remove SatChecker reference data from fields used to check for duplicate observations\n\n* Remove key prefix from logging",
          "timestamp": "2026-01-12T15:35:50-08:00",
          "tree_id": "8efc696a29efe0ad5c0929fb79af629e2119811f",
          "url": "https://github.com/iausathub/score/commit/73515323ca068ad14a3addb15e43ac31ce382115"
        },
        "date": 1768261032446,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 54.46609866301664,
            "unit": "iter/sec",
            "range": "stddev: 0.010248421241263022",
            "extra": "mean: 18.36004458823147 msec\nrounds: 17"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 196.28932930048458,
            "unit": "iter/sec",
            "range": "stddev: 0.00012758207612076936",
            "extra": "mean: 5.094520438597939 msec\nrounds: 57"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 1.9549222554846244,
            "unit": "iter/sec",
            "range": "stddev: 0.18311535331683343",
            "extra": "mean: 511.5292934000081 msec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 2.4688321263641755,
            "unit": "iter/sec",
            "range": "stddev: 0.016841723874118",
            "extra": "mean: 405.0498166000011 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f3cef41466c8af0618cc74a5456c94b66caa3f9f",
          "message": "Fix name/id lookup (#118)\n\n* Update obs_id field used with download results button after each search\n\n* Update tests\n\n* Add reset button to all sky plot, security improvements for the modal dialog\n\n* Upload observations via API (#113)\n\n* Add upload observation endpoint to API; split API code into files for each route and separate data schemas; make routes consistent for existing data query endpoints\n\n* Update observation summary with created vs. duplicate if observation was created or not; update documentation; update order of endpoints for observation endpoints; add tests\n\n* Update requirements.txt\n\n* Update package versions; change api upload test to use mocks to avoid Redis, and clean up comments\n\n* Update API documentation and fix formatting errors\n\n* Allow notification email to be null\n\n* Add API key for upload authentication; add page to request API key with email and ORCID ID verification and admin pages to manage/add/revoke keys\n\n* Fix formatting\n\n* Add default SCORE_URL\n\n* Add orcid_id to admin view\n\n* Add missing orcid_id to session to view API key after request\n\n* Fix for missing satellite names in API upload data\n\n* Add PlanetLabs satellites as a constellation set for visualizations\n\n* Remove SatChecker reference data from fields used to check for duplicate observations\n\n* Remove key prefix from logging\n\n* Update data structure used in name/id lookup to match SatChecker response structure\n\n* Update black version and formatting fixes; update additional functions and tests to reflect SatChecker response format changes\n\n* Update black pre-commit hook\n\n* Update requirements.txt\n\n* Update data structure in add_additional_data",
          "timestamp": "2026-02-03T16:51:57-08:00",
          "tree_id": "49430f927643dde2256018a010fe92bc292652dd",
          "url": "https://github.com/iausathub/score/commit/f3cef41466c8af0618cc74a5456c94b66caa3f9f"
        },
        "date": 1770166399557,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 53.37109524132403,
            "unit": "iter/sec",
            "range": "stddev: 0.011201457355335448",
            "extra": "mean: 18.736733722221288 msec\nrounds: 54"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 192.96980965890478,
            "unit": "iter/sec",
            "range": "stddev: 0.00013699541435275396",
            "extra": "mean: 5.18215777777679 msec\nrounds: 54"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 1.904879385386063,
            "unit": "iter/sec",
            "range": "stddev: 0.03728812016779685",
            "extra": "mean: 524.9676213999919 msec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 2.0003175520116243,
            "unit": "iter/sec",
            "range": "stddev: 0.034985994975411244",
            "extra": "mean: 499.92062460000284 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ab894d62df6f0264d4e102538975a0fbe44f7c82",
          "message": "Update response parsing for get-satellite-data from SatChecker (#119)\n\n\n* Update satellite metadata endpoint response format\n\n* Update test satellite for views tests to use a real name/norad ID",
          "timestamp": "2026-02-25T10:42:04-08:00",
          "tree_id": "46bdcc769e3621419cdf0bfb8f88612365549e68",
          "url": "https://github.com/iausathub/score/commit/ab894d62df6f0264d4e102538975a0fbe44f7c82"
        },
        "date": 1772045022357,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 49.51477588971993,
            "unit": "iter/sec",
            "range": "stddev: 0.013512720463269321",
            "extra": "mean: 20.1959916415095 msec\nrounds: 53"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 175.3692241181054,
            "unit": "iter/sec",
            "range": "stddev: 0.00010952175763019359",
            "extra": "mean: 5.7022548000014694 msec\nrounds: 50"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 0.8457610944403534,
            "unit": "iter/sec",
            "range": "stddev: 0.2327677648432383",
            "extra": "mean: 1.1823669905999963 sec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 0.9171703867625187,
            "unit": "iter/sec",
            "range": "stddev: 0.09612867183668022",
            "extra": "mean: 1.0903099516000054 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2c882ca012daafc821e8535bfe0bc1a8e40648a9",
          "message": "Exclude space-based observations from the observer map (#122)\n\n\n* Update test satellite for views tests to use a real name/norad ID\n\n* Exclude space-based observations from the observer map",
          "timestamp": "2026-04-20T15:19:30-07:00",
          "tree_id": "c55cff0dc57b7c9b86fde7a6b9b7c37438173d7a",
          "url": "https://github.com/iausathub/score/commit/2c882ca012daafc821e8535bfe0bc1a8e40648a9"
        },
        "date": 1776723652197,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 54.218813522457324,
            "unit": "iter/sec",
            "range": "stddev: 0.011126087864777541",
            "extra": "mean: 18.443782425924944 msec\nrounds: 54"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 195.01771730724718,
            "unit": "iter/sec",
            "range": "stddev: 0.00028791149579943034",
            "extra": "mean: 5.127739232146362 msec\nrounds: 56"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 0.8905794958156138,
            "unit": "iter/sec",
            "range": "stddev: 0.05437321073021245",
            "extra": "mean: 1.1228643874 sec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 0.8997133693867602,
            "unit": "iter/sec",
            "range": "stddev: 0.09874192648600794",
            "extra": "mean: 1.111465088799997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "distinct": true,
          "id": "6b2de5ae0c6e3ba2cd351ce9cefb772fb075304f",
          "message": "Fix BOM character issue",
          "timestamp": "2026-05-01T09:56:57-07:00",
          "tree_id": "9985f21ecf7c2415dfba0b73a1bf66e3adb2620d",
          "url": "https://github.com/iausathub/score/commit/6b2de5ae0c6e3ba2cd351ce9cefb772fb075304f"
        },
        "date": 1777672316144,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 55.24045146060417,
            "unit": "iter/sec",
            "range": "stddev: 0.010568808988221412",
            "extra": "mean: 18.102676092594393 msec\nrounds: 54"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 192.40153482982382,
            "unit": "iter/sec",
            "range": "stddev: 0.00018725853291907415",
            "extra": "mean: 5.1974637358505715 msec\nrounds: 53"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 0.6133344640538522,
            "unit": "iter/sec",
            "range": "stddev: 0.22565426878435538",
            "extra": "mean: 1.6304317768000032 sec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 0.6735614944852597,
            "unit": "iter/sec",
            "range": "stddev: 0.12221387320001002",
            "extra": "mean: 1.4846454379999954 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "distinct": true,
          "id": "c45da426ac1a719d925bb954d3e17b7b219b35de",
          "message": "Update satellite altitude check to account for space-based positions",
          "timestamp": "2026-05-05T16:49:23-07:00",
          "tree_id": "6c534d161c92e6c588c1d051a413449d244a9e1e",
          "url": "https://github.com/iausathub/score/commit/c45da426ac1a719d925bb954d3e17b7b219b35de"
        },
        "date": 1778025288905,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 48.94118212871418,
            "unit": "iter/sec",
            "range": "stddev: 0.015452193674130199",
            "extra": "mean: 20.432689945453767 msec\nrounds: 55"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 165.6644614998402,
            "unit": "iter/sec",
            "range": "stddev: 0.0005213449427584477",
            "extra": "mean: 6.036297652173062 msec\nrounds: 46"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 1.317935101509572,
            "unit": "iter/sec",
            "range": "stddev: 0.07662735562658055",
            "extra": "mean: 758.7627030000135 msec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 1.253349639893449,
            "unit": "iter/sec",
            "range": "stddev: 0.10955597190066495",
            "extra": "mean: 797.8619597999909 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a06818051848e5073999e5c73481aecf0f4405e4",
          "message": "Update CPS logo (#124)\n\n* Update obs_id field used with download results button after each search\n\n* Update tests\n\n* Add reset button to all sky plot, security improvements for the modal dialog\n\n* Upload observations via API (#113)\n\n* Add upload observation endpoint to API; split API code into files for each route and separate data schemas; make routes consistent for existing data query endpoints\n\n* Update observation summary with created vs. duplicate if observation was created or not; update documentation; update order of endpoints for observation endpoints; add tests\n\n* Update requirements.txt\n\n* Update package versions; change api upload test to use mocks to avoid Redis, and clean up comments\n\n* Update API documentation and fix formatting errors\n\n* Allow notification email to be null\n\n* Add API key for upload authentication; add page to request API key with email and ORCID ID verification and admin pages to manage/add/revoke keys\n\n* Fix formatting\n\n* Add default SCORE_URL\n\n* Add orcid_id to admin view\n\n* Add missing orcid_id to session to view API key after request\n\n* Fix for missing satellite names in API upload data\n\n* Add PlanetLabs satellites as a constellation set for visualizations\n\n* Remove SatChecker reference data from fields used to check for duplicate observations\n\n* Remove key prefix from logging\n\n* Update data structure used in name/id lookup to match SatChecker response structure\n\n* Update black version and formatting fixes; update additional functions and tests to reflect SatChecker response format changes\n\n* Update black pre-commit hook\n\n* Update requirements.txt\n\n* Update data structure in add_additional_data\n\n* Update satellite metadata endpoint response format\n\n* Update test satellite for views tests to use a real name/norad ID\n\n* Exclude space-based observations from the observer map\n\n* Update CPS logo\n\n* Fix broken tests",
          "timestamp": "2026-06-12T14:45:55-07:00",
          "tree_id": "be64830d0a30534beff96f156665dc32435377c1",
          "url": "https://github.com/iausathub/score/commit/a06818051848e5073999e5c73481aecf0f4405e4"
        },
        "date": 1781300831205,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 57.51224394245171,
            "unit": "iter/sec",
            "range": "stddev: 0.010189872593746582",
            "extra": "mean: 17.38760186440694 msec\nrounds: 59"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 200.3560880390506,
            "unit": "iter/sec",
            "range": "stddev: 0.0004839631820583781",
            "extra": "mean: 4.991113620690648 msec\nrounds: 58"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 2.3265379963536645,
            "unit": "iter/sec",
            "range": "stddev: 0.059981966183409965",
            "extra": "mean: 429.82319719999396 msec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 2.234153441642269,
            "unit": "iter/sec",
            "range": "stddev: 0.0887370146199137",
            "extra": "mean: 447.59683080000343 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "distinct": true,
          "id": "9e32931d60cc0832ad430e62d50bed6490ad177f",
          "message": "Rename logo file to update",
          "timestamp": "2026-06-12T15:53:21-07:00",
          "tree_id": "78beff71ce1e96e4a11b64de7604391d37cfceb7",
          "url": "https://github.com/iausathub/score/commit/9e32931d60cc0832ad430e62d50bed6490ad177f"
        },
        "date": 1781304897629,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 54.3840517312452,
            "unit": "iter/sec",
            "range": "stddev: 0.012939225076952984",
            "extra": "mean: 18.387743615385524 msec\nrounds: 39"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 162.47349745367214,
            "unit": "iter/sec",
            "range": "stddev: 0.007250537456253651",
            "extra": "mean: 6.1548499642850425 msec\nrounds: 56"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 0.6964811467531304,
            "unit": "iter/sec",
            "range": "stddev: 0.16544318475611397",
            "extra": "mean: 1.435789044200004 sec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 0.6439403114421361,
            "unit": "iter/sec",
            "range": "stddev: 0.26911856240993715",
            "extra": "mean: 1.5529389637999997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d5b78935cb14d407df2b4ed228dec3e3b7999fab",
          "message": "Change NaN values to none before saving (#126)\n\n* Change NaN values to none before saving",
          "timestamp": "2026-07-17T12:27:06-07:00",
          "tree_id": "1f097fb377f5441b8fbf254ff52069a5b09e6e6f",
          "url": "https://github.com/iausathub/score/commit/d5b78935cb14d407df2b4ed228dec3e3b7999fab"
        },
        "date": 1784316507772,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 51.51472788088485,
            "unit": "iter/sec",
            "range": "stddev: 0.01361327519807501",
            "extra": "mean: 19.411924339622917 msec\nrounds: 53"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 193.9863967593981,
            "unit": "iter/sec",
            "range": "stddev: 0.0000920180863531939",
            "extra": "mean: 5.155000642855916 msec\nrounds: 56"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 0.9042609243160954,
            "unit": "iter/sec",
            "range": "stddev: 0.09549554221862132",
            "extra": "mean: 1.1058754979999974 sec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 0.8183900865847581,
            "unit": "iter/sec",
            "range": "stddev: 0.25246152613422973",
            "extra": "mean: 1.2219111843999997 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "852dbcab4d42104e82bbeaf734a868c158c7781d",
          "message": "Upgrade Django and dependencies (#129)\n\n* Change NaN values to none before saving\n\n* Bump Django from 4.2.16 to 5.2.16 and resolve dependency conflicts\n\n- Remove unused django-bootstrap-v5 (pinned django<5.0, abandoned)\n- Bump djangorestframework 3.14.0 -> 3.16.1 (Django 5.x compat)\n- Bump django-health-check 3.18.1 -> 3.24.0 (drops removed DEFAULT_FILE_STORAGE)\n- Bump django-anymail 10.2 -> 13.0, django-jazzmin 2.6.1 -> 3.0.1,\n  django-recaptcha 4.0.0 -> 4.1.0, django-compressor 4.4 -> 4.5.1\n  (with transitive rcssmin/rjsmin pins)\n- Replace removed django.utils.timezone.utc with datetime.timezone.utc in tests\n\n* Fix broken test (SatChecker data change)",
          "timestamp": "2026-08-10T21:33:02-07:00",
          "tree_id": "389c4916ad19724f56c526c215029cf3e799da14",
          "url": "https://github.com/iausathub/score/commit/852dbcab4d42104e82bbeaf734a868c158c7781d"
        },
        "date": 1786422872731,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 57.30965009388281,
            "unit": "iter/sec",
            "range": "stddev: 0.00967316132835359",
            "extra": "mean: 17.449068322033593 msec\nrounds: 59"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 190.38311815327341,
            "unit": "iter/sec",
            "range": "stddev: 0.0001638092843476366",
            "extra": "mean: 5.252566559997831 msec\nrounds: 50"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 0.9578334960011732,
            "unit": "iter/sec",
            "range": "stddev: 0.06773162919559374",
            "extra": "mean: 1.044022791200001 sec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 0.9849077860269009,
            "unit": "iter/sec",
            "range": "stddev: 0.058160556037359604",
            "extra": "mean: 1.0153234791999979 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c6cce89ecf969668fcb1bd9b09537e3fdbcdcac1",
          "message": "Update additional dependencies (security) (#131)\n\n* Bump vulnerable dependencies to resolve Dependabot security alerts\n\nPatch versions for known CVEs (verified clean with pip-audit):\n- black 26.1.0 -> 26.3.1, click 8.1.7 -> 8.3.3\n- certifi 2024.2.2 -> 2024.7.4, idna 3.6 -> 3.15\n- cryptography 42.0.5 -> 50.0.0 (requires cffi 1.16.0 -> 2.1.1)\n- filelock 3.13.1 -> 3.20.3, virtualenv 20.25.0 -> 20.36.1\n- gunicorn 21.2.0 -> 23.0.0, requests 2.31.0 -> 2.33.0\n- setuptools 69.5.1 -> 83.0.0, sqlparse 0.4.4 -> 0.5.4\n- soupsieve 2.5 -> 2.8.4, pytest 8.3.5 -> 9.0.3\n- urllib3 2.0.7 -> 2.7.0\n\nConflict resolutions:\n- Bump boto3/botocore 1.34.40 -> 1.43.68 and s3transfer 0.10.0 -> 0.19.2\n  (botocore 1.34.40 capped urllib3<2.1, blocking the urllib3 fix)\n- Fix benchmark_data fixture to depend on the db fixture instead of an\n  ineffective @pytest.mark.django_db (removed as a no-op in pytest 9)",
          "timestamp": "2026-08-11T09:05:20-07:00",
          "tree_id": "f7601fa9c75c631fc032103b3857ffe17618d069",
          "url": "https://github.com/iausathub/score/commit/c6cce89ecf969668fcb1bd9b09537e3fdbcdcac1"
        },
        "date": 1786464405591,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 71.5515293011113,
            "unit": "iter/sec",
            "range": "stddev: 0.010812122654079277",
            "extra": "mean: 13.975941671235091 msec\nrounds: 73"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 259.56641112410847,
            "unit": "iter/sec",
            "range": "stddev: 0.00015880758956650693",
            "extra": "mean: 3.852578597012162 msec\nrounds: 67"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 2.1631715845504056,
            "unit": "iter/sec",
            "range": "stddev: 0.03164922836975213",
            "extra": "mean: 462.28417899999386 msec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 2.077539077711244,
            "unit": "iter/sec",
            "range": "stddev: 0.03809787029193565",
            "extra": "mean: 481.33871979999867 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9f88377066567a2083b0782c03d148511d516f38",
          "message": "Bump sqlparse from 0.5.4 to 0.6.0 (#132)\n\nBumps [sqlparse](https://github.com/andialbrecht/sqlparse) from 0.5.4 to 0.6.0.\n- [Changelog](https://github.com/andialbrecht/sqlparse/blob/master/CHANGELOG)\n- [Commits](https://github.com/andialbrecht/sqlparse/compare/0.5.4...0.6.0)\n\n---\nupdated-dependencies:\n- dependency-name: sqlparse\n  dependency-version: 0.6.0\n  dependency-type: direct:production\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-02T10:20:03-07:00",
          "tree_id": "57de83bfa21ea0c9ae4a0f9e036e779297bdb654",
          "url": "https://github.com/iausathub/score/commit/9f88377066567a2083b0782c03d148511d516f38"
        },
        "date": 1788369692554,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 51.80096769733167,
            "unit": "iter/sec",
            "range": "stddev: 0.01470579157419335",
            "extra": "mean: 19.3046586666664 msec\nrounds: 57"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 190.1827944257723,
            "unit": "iter/sec",
            "range": "stddev: 0.0002614021054683083",
            "extra": "mean: 5.258099204080717 msec\nrounds: 49"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 0.853316175042831,
            "unit": "iter/sec",
            "range": "stddev: 0.16764659686813432",
            "extra": "mean: 1.1718985637999964 sec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 0.8888700845064522,
            "unit": "iter/sec",
            "range": "stddev: 0.10522957480400975",
            "extra": "mean: 1.1250237998000046 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "29cecb40f65052a39d258858b3126b58cc26d9c9",
          "message": "Bump djangorestframework from 3.16.1 to 3.17.2 (#133)\n\nBumps [djangorestframework](https://github.com/encode/django-rest-framework) from 3.16.1 to 3.17.2.\n- [Release notes](https://github.com/encode/django-rest-framework/releases)\n- [Commits](https://github.com/encode/django-rest-framework/compare/3.16.1...3.17.2)\n\n---\nupdated-dependencies:\n- dependency-name: djangorestframework\n  dependency-version: 3.17.2\n  dependency-type: direct:production\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-02T10:24:45-07:00",
          "tree_id": "10c5a2ec2d0fb9b7d961d22e52a223d2b22ee02b",
          "url": "https://github.com/iausathub/score/commit/29cecb40f65052a39d258858b3126b58cc26d9c9"
        },
        "date": 1788369977006,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 52.23932573194897,
            "unit": "iter/sec",
            "range": "stddev: 0.012947268063499395",
            "extra": "mean: 19.14266667857107 msec\nrounds: 56"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 175.04572155350778,
            "unit": "iter/sec",
            "range": "stddev: 0.000336380620703077",
            "extra": "mean: 5.7127931555546265 msec\nrounds: 45"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 0.7223895671366002,
            "unit": "iter/sec",
            "range": "stddev: 0.22462313282934987",
            "extra": "mean: 1.384294632000001 sec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 0.7831118993205476,
            "unit": "iter/sec",
            "range": "stddev: 0.10484800830917515",
            "extra": "mean: 1.2769567169999987 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "54bde31524d4599f228d1107488c406828eadb3f",
          "message": "Bug fixes (#134)\n\n* Fix for only integers allowed for lat/long in satellite position lookup\n\n* Fix observer-altitude unit bug in satellite visibility check",
          "timestamp": "2026-09-04T10:14:30-07:00",
          "tree_id": "3804e35ee6858a58df398dce3f9ac3598a7574c6",
          "url": "https://github.com/iausathub/score/commit/54bde31524d4599f228d1107488c406828eadb3f"
        },
        "date": 1788542150527,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 56.94022902269036,
            "unit": "iter/sec",
            "range": "stddev: 0.010227696886952912",
            "extra": "mean: 17.562275690909246 msec\nrounds: 55"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 190.75059816349398,
            "unit": "iter/sec",
            "range": "stddev: 0.00022286410828215202",
            "extra": "mean: 5.24244751852831 msec\nrounds: 54"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 2.4303296110183346,
            "unit": "iter/sec",
            "range": "stddev: 0.06657451142215438",
            "extra": "mean: 411.46682139999484 msec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 2.2981864400403573,
            "unit": "iter/sec",
            "range": "stddev: 0.0685223528002521",
            "extra": "mean: 435.1257071999953 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e9ff16a00b079865e8500cace01caa34df287c76",
          "message": "Add plots for brightness per constellation at observed altitude and 1000km (#135)\n\n* Fix for only integers allowed for lat/long in satellite position lookup\n\n* Fix observer-altitude unit bug in satellite visibility check\n\n* Save Starlink generation info when satellites are added to db\n\n* Add two new plots for observed brightness by operator; change Kuiper to Amazon LEO\n\n* Constellation brightness vs altitude plots; plot download buttons",
          "timestamp": "2026-09-17T15:07:56-07:00",
          "tree_id": "0f2ef4d2ef989cf95cbb9a2cd7eb4b012be56e2c",
          "url": "https://github.com/iausathub/score/commit/e9ff16a00b079865e8500cace01caa34df287c76"
        },
        "date": 1789682953971,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 56.97138684227335,
            "unit": "iter/sec",
            "range": "stddev: 0.011686988843369961",
            "extra": "mean: 17.552670830508724 msec\nrounds: 59"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 205.29144216377074,
            "unit": "iter/sec",
            "range": "stddev: 0.000319392689659085",
            "extra": "mean: 4.871123654546947 msec\nrounds: 55"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 1.3179467951278732,
            "unit": "iter/sec",
            "range": "stddev: 0.06758008143782629",
            "extra": "mean: 758.7559708000015 msec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 1.5104485044194766,
            "unit": "iter/sec",
            "range": "stddev: 0.05651775542490902",
            "extra": "mean: 662.0550101999925 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "distinct": true,
          "id": "dc630abceb65ebb8918ecffbe3ff897e0f24ea87",
          "message": "Prevent tooltip from showing text for more than 1 point",
          "timestamp": "2026-09-17T20:32:28-07:00",
          "tree_id": "f8077fdbee8140ae07b73b275b3aecbfc2b07b99",
          "url": "https://github.com/iausathub/score/commit/dc630abceb65ebb8918ecffbe3ff897e0f24ea87"
        },
        "date": 1789749654684,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 59.312405133329946,
            "unit": "iter/sec",
            "range": "stddev: 0.011204152235501696",
            "extra": "mean: 16.859879442623733 msec\nrounds: 61"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 197.08643761506457,
            "unit": "iter/sec",
            "range": "stddev: 0.00025536749536651164",
            "extra": "mean: 5.0739158518514085 msec\nrounds: 54"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 1.3613184192899501,
            "unit": "iter/sec",
            "range": "stddev: 0.06500612051275965",
            "extra": "mean: 734.5819948000042 msec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 1.406942013354545,
            "unit": "iter/sec",
            "range": "stddev: 0.057600616960608496",
            "extra": "mean: 710.761346600006 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "da251d1d7fffca1f6a6c9e2129e45c458cce5164",
          "message": "Merge pull request #136 from iausathub/develop\n\nAdd Carto API key; fix for satellite pages if only obs are non-detections",
          "timestamp": "2026-09-30T20:25:51+02:00",
          "tree_id": "582bdd0bf00c1be1018ecabeee3f39eeb974a55c",
          "url": "https://github.com/iausathub/score/commit/da251d1d7fffca1f6a6c9e2129e45c458cce5164"
        },
        "date": 1790792846613,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 70.5019076000505,
            "unit": "iter/sec",
            "range": "stddev: 0.011721795241078104",
            "extra": "mean: 14.184013369863537 msec\nrounds: 73"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 252.52496604089472,
            "unit": "iter/sec",
            "range": "stddev: 0.00021730979482424508",
            "extra": "mean: 3.9600044925382027 msec\nrounds: 67"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 0.754819940964657,
            "unit": "iter/sec",
            "range": "stddev: 0.10520630569714985",
            "extra": "mean: 1.324819265800005 sec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 0.7821610318388456,
            "unit": "iter/sec",
            "range": "stddev: 0.07734884716952897",
            "extra": "mean: 1.2785091040000025 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "78736000ddd170fd0f4af9ec82acdb81780bb703",
          "message": "Document AI usage in project\n\nAdded section on AI usage and code development.",
          "timestamp": "2026-11-13T14:36:26-08:00",
          "tree_id": "58477008360bda4c60db4b714246723be786cc46",
          "url": "https://github.com/iausathub/score/commit/78736000ddd170fd0f4af9ec82acdb81780bb703"
        },
        "date": 1794609463913,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 70.78872854435772,
            "unit": "iter/sec",
            "range": "stddev: 0.012301094906024483",
            "extra": "mean: 14.126542749999793 msec\nrounds: 72"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 254.96164027754963,
            "unit": "iter/sec",
            "range": "stddev: 0.00020760183140730362",
            "extra": "mean: 3.9221586388893885 msec\nrounds: 72"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 1.891144959349759,
            "unit": "iter/sec",
            "range": "stddev: 0.03615916453751363",
            "extra": "mean: 528.7801947999981 msec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 1.95775315369198,
            "unit": "iter/sec",
            "range": "stddev: 0.02390337264679995",
            "extra": "mean: 510.7896254000025 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michelle.dadighat@noirlab.edu",
            "name": "Michelle Dadighat",
            "username": "mdadighat"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b52d22c7051fcaf69196e10dfad2b9209b69195e",
          "message": "Merge pull request #140 from iausathub/develop\n\nDevelop",
          "timestamp": "2026-12-02T11:50:25-08:00",
          "tree_id": "70019c93ddf1286bbe504f530581f28990e79c82",
          "url": "https://github.com/iausathub/score/commit/b52d22c7051fcaf69196e10dfad2b9209b69195e"
        },
        "date": 1796241114047,
        "tool": "pytest",
        "benches": [
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_satellite_query",
            "value": 77.19864812409126,
            "unit": "iter/sec",
            "range": "stddev: 0.009478681197748544",
            "extra": "mean: 12.953594710526174 msec\nrounds: 76"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_view_satellite_observations",
            "value": 286.18331632105753,
            "unit": "iter/sec",
            "range": "stddev: 0.0003205603314541812",
            "extra": "mean: 3.494263791667507 msec\nrounds: 72"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_observations",
            "value": 0.939670273504811,
            "unit": "iter/sec",
            "range": "stddev: 0.37130733739627475",
            "extra": "mean: 1.0642030808000016 sec\nrounds: 5"
          },
          {
            "name": "repository/tests/test_benchmark.py::test_benchmark_api_satellite_observations",
            "value": 0.9857673272968047,
            "unit": "iter/sec",
            "range": "stddev: 0.08464680752417181",
            "extra": "mean: 1.0144381664000008 sec\nrounds: 5"
          }
        ]
      }
    ]
  }
}