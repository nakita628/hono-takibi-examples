<h1 id="ga4gh-tool-discovery-api">GA4GH Tool Discovery API v2.1.0</h1>

> Scroll down for code samples, example requests and responses. Select a language for code samples from the tabs above or the mobile navigation menu.

Proposed API for GA4GH (Global Alliance for Genomics & Health) tool repositories. A tool consists of a set of container images that are paired with a set of documents. Examples of documents include CWL (Common Workflow Language), WDL (Workflow Description Language), NFL (Nextflow), GXFORMAT2 (Galaxy) or SMK (Snakemake) that describe how to use those images and a set of specifications for those images (examples are Dockerfiles or Singularity recipes) that describe how to reproduce those images in the future. We use the following terminology, a "container image" describes a container as stored at rest on a filesystem, a "tool" describes one of the triples as described above. In practice, examples of "tools" include CWL CommandLineTools, CWL Workflows, WDL workflows, and Nextflow workflows that reference containers in formats such as Docker or Singularity.

Base URLs:

* <a href="https://raw.githubusercontent.com/ga4gh/trs/v2">https://raw.githubusercontent.com/ga4gh/trs/v2</a>

<a href="https://github.com/ga4gh/tool-registry-schemas">Description of GA4GH Tool Registry (Exchange) Schema</a>

# Authentication

- HTTP Authentication, scheme: bearer

<h1 id="ga4gh-tool-discovery-api-ga4gh">GA4GH</h1>

A group of web resources proposed as a common standard for tool repositories

<a href="https://ga4gh.github.io/tool-registry-service-schemas/">External documentation</a>

## List one specific tool, acts as an anchor for self references

<a id="opIdtoolsIdGet"></a>

> Code samples

```bash
curl http://localhost:8080/tools/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /tools/{id}`

This endpoint returns one specific tool (which has ToolVersions nested inside it).

<h3 id="list-one-specific-tool-acts-as-an-anchor-for-self-references-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|A unique identifier of the tool, scoped to this registry, for example `123456`.|
|includeVersions|query|boolean|false|Support for this parameter is optional for tool registries.<br>If false, the `versions` array of each returned tool will be empty. Use `/tools/{id}/versions` to retrieve the versions of a tool. If not specified in the request, versions are included.|

> Example responses

> 200 Response

```json
{
  "url": "http://agora.broadinstitute.org/tools/123456",
  "id": 123456,
  "aliases": [
    [
      "630d31c3-381e-488d-b639-ce5d047a0142",
      "dockstore.org:630d31c3-381e-488d-b639-ce5d047a0142",
      "bio.tools:630d31c3-381e-488d-b639-ce5d047a0142"
    ]
  ],
  "organization": "string",
  "name": "string",
  "toolclass": {
    "id": "string",
    "name": "string",
    "description": "string"
  },
  "description": "string",
  "meta_version": "string",
  "has_checker": true,
  "checker_url": "string",
  "versions": [
    {
      "author": [
        "string"
      ],
      "name": "string",
      "url": "http://agora.broadinstitute.org/tools/123456/versions/1",
      "id": "v1",
      "is_production": true,
      "images": [
        {
          "registry_host": [
            "registry.hub.docker.com"
          ],
          "image_name": [
            "quay.io/seqware/seqware_full/1.1",
            "ubuntu:latest"
          ],
          "size": 0,
          "updated": "string",
          "checksum": [
            {
              "checksum": "77af4d6b9913e693e8d0b4b294fa62ade6054e6b2f1ffb617ac955dd63fb0182",
              "type": "sha256"
            }
          ],
          "image_type": "Docker"
        }
      ],
      "descriptor_type": [
        "CWL"
      ],
      "descriptor_type_version": "{\n  \"WDL\": [\"1.0\", \"1.1\"],\n  \"CWL\": [\"v1.0.2\"],\n  \"NFL\": [\"DSL2\"]\n}\n",
      "containerfile": true,
      "description": "string",
      "meta_version": "string",
      "verified": true,
      "verified_source": [
        "string"
      ],
      "signed": true,
      "included_apps": [
        "https://bio.tools/tool/mytum.de/SNAP2/1",
        "https://bio.tools/bioexcel_seqqc"
      ]
    }
  ]
}
```

> 404 Response

```json
{
  "code": 500,
  "message": "Internal Server Error"
}
```

<h3 id="list-one-specific-tool-acts-as-an-anchor-for-self-references-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A tool.|[Tool](#schematool)|
|404|Not Found|The tool can not be found.|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BEARER
</aside>

## List versions of a tool

<a id="opIdtoolsIdVersionsGet"></a>

> Code samples

```bash
curl http://localhost:8080/tools/string/versions \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /tools/{id}/versions`

Returns all versions of the specified tool. Results may be paginated using the offset and limit query parameters.

<h3 id="list-versions-of-a-tool-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|A unique identifier of the tool, scoped to this registry, for example `123456`.|
|offset|query|string|false|Start index of paging. Pagination results can be based on numbers or other values chosen by the registry implementor (for example, SHA values). If this exceeds the current result set return an empty set.  If not specified in the request, this will start at the beginning of the results.|
|limit|query|integer(int32)|false|Amount of records to return in a given page.|

> Example responses

> 200 Response

```json
[
  {
    "author": [
      "string"
    ],
    "name": "string",
    "url": "http://agora.broadinstitute.org/tools/123456/versions/1",
    "id": "v1",
    "is_production": true,
    "images": [
      {
        "registry_host": [
          "registry.hub.docker.com"
        ],
        "image_name": [
          "quay.io/seqware/seqware_full/1.1",
          "ubuntu:latest"
        ],
        "size": 0,
        "updated": "string",
        "checksum": [
          {
            "checksum": "77af4d6b9913e693e8d0b4b294fa62ade6054e6b2f1ffb617ac955dd63fb0182",
            "type": "sha256"
          }
        ],
        "image_type": "Docker"
      }
    ],
    "descriptor_type": [
      "CWL"
    ],
    "descriptor_type_version": "{\n  \"WDL\": [\"1.0\", \"1.1\"],\n  \"CWL\": [\"v1.0.2\"],\n  \"NFL\": [\"DSL2\"]\n}\n",
    "containerfile": true,
    "description": "string",
    "meta_version": "string",
    "verified": true,
    "verified_source": [
      "string"
    ],
    "signed": true,
    "included_apps": [
      "https://bio.tools/tool/mytum.de/SNAP2/1",
      "https://bio.tools/bioexcel_seqqc"
    ]
  }
]
```

<h3 id="list-versions-of-a-tool-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|An array of tool versions.|Inline|

<h3 id="list-versions-of-a-tool-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[ToolVersion](#schematoolversion)]|false|none|none|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|200|next_page|string||A URL that can be used to reach the next page based on the current offset and page record limit.|
|200|last_page|string||A URL that can be used to reach the last page based on the current page record limit.|
|200|self_link|string||A URL that can be used to return to the current page later.|
|200|current_offset|string||The current start index of the paging used for this result.|
|200|current_limit|integer||The current page record limit used for this result.|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BEARER
</aside>

## List one specific tool version, acts as an anchor for self references

<a id="opIdtoolsIdVersionsVersionIdGet"></a>

> Code samples

```bash
curl http://localhost:8080/tools/string/versions/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /tools/{id}/versions/{version_id}`

This endpoint returns one specific tool version.

<h3 id="list-one-specific-tool-version-acts-as-an-anchor-for-self-references-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|A unique identifier of the tool, scoped to this registry, for example `123456`.|
|version_id|path|string|true|An identifier of the tool version, scoped to this registry, for example `v1`. We recommend that versions use semantic versioning https://semver.org/spec/v2.0.0.html  (For example, `1.0.0` instead of `develop`)|

> Example responses

> 200 Response

```json
{
  "author": [
    "string"
  ],
  "name": "string",
  "url": "http://agora.broadinstitute.org/tools/123456/versions/1",
  "id": "v1",
  "is_production": true,
  "images": [
    {
      "registry_host": [
        "registry.hub.docker.com"
      ],
      "image_name": [
        "quay.io/seqware/seqware_full/1.1",
        "ubuntu:latest"
      ],
      "size": 0,
      "updated": "string",
      "checksum": [
        {
          "checksum": "77af4d6b9913e693e8d0b4b294fa62ade6054e6b2f1ffb617ac955dd63fb0182",
          "type": "sha256"
        }
      ],
      "image_type": "Docker"
    }
  ],
  "descriptor_type": [
    "CWL"
  ],
  "descriptor_type_version": "{\n  \"WDL\": [\"1.0\", \"1.1\"],\n  \"CWL\": [\"v1.0.2\"],\n  \"NFL\": [\"DSL2\"]\n}\n",
  "containerfile": true,
  "description": "string",
  "meta_version": "string",
  "verified": true,
  "verified_source": [
    "string"
  ],
  "signed": true,
  "included_apps": [
    "https://bio.tools/tool/mytum.de/SNAP2/1",
    "https://bio.tools/bioexcel_seqqc"
  ]
}
```

> 404 Response

```json
{
  "code": 500,
  "message": "Internal Server Error"
}
```

<h3 id="list-one-specific-tool-version-acts-as-an-anchor-for-self-references-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A tool version.|[ToolVersion](#schematoolversion)|
|404|Not Found|The tool can not be found.|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BEARER
</aside>

## List all tools

<a id="opIdtoolsGet"></a>

> Code samples

```bash
curl http://localhost:8080/tools \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /tools`

This endpoint returns all tools available or a filtered subset using metadata query parameters.


<h3 id="list-all-tools-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|query|string|false|A unique identifier of the tool, scoped to this registry, for example `123456`.|
|alias|query|string|false|Support for this parameter is optional for tool registries that support aliases.<br>If provided will only return entries with the given alias.|
|toolClass|query|string|false|Filter tools by the name of the subclass (#/definitions/ToolClass)|
|descriptorType|query|[DescriptorType](#schemadescriptortype)|false|Filter tools by the name of the descriptor type|
|tags|query|[string]|false|Filter tools by registry specific tags|
|registry|query|string|false|The image registry that contains the image.|
|organization|query|string|false|The organization in the registry that published the image.|
|name|query|string|false|The name of the image.|
|toolname|query|string|false|The name of the tool.|
|description|query|string|false|The description of the tool.|
|author|query|string|false|The author of the tool (TODO a thought occurs, are we assuming that the author of the CWL and the image are the same?).|
|checker|query|boolean|false|Return only checker workflows.|
|includeVersions|query|boolean|false|Support for this parameter is optional for tool registries.<br>If false, the `versions` array of each returned tool will be empty. Use `/tools/{id}/versions` to retrieve the versions of a tool. If not specified in the request, versions are included.|
|offset|query|string|false|Start index of paging. Pagination results can be based on numbers or other values chosen by the registry implementor (for example, SHA values). If this exceeds the current result set return an empty set.  If not specified in the request, this will start at the beginning of the results.|
|limit|query|integer(int32)|false|Amount of records to return in a given page.|

#### Enumerated Values

|Parameter|Value|
|---|---|
|descriptorType|CWL|
|descriptorType|WDL|
|descriptorType|NFL|
|descriptorType|GALAXY|
|descriptorType|SMK|

> Example responses

> 200 Response

```json
[
  {
    "url": "http://agora.broadinstitute.org/tools/123456",
    "id": 123456,
    "aliases": [
      [
        "630d31c3-381e-488d-b639-ce5d047a0142",
        "dockstore.org:630d31c3-381e-488d-b639-ce5d047a0142",
        "bio.tools:630d31c3-381e-488d-b639-ce5d047a0142"
      ]
    ],
    "organization": "string",
    "name": "string",
    "toolclass": {
      "id": "string",
      "name": "string",
      "description": "string"
    },
    "description": "string",
    "meta_version": "string",
    "has_checker": true,
    "checker_url": "string",
    "versions": [
      {
        "author": [
          "string"
        ],
        "name": "string",
        "url": "http://agora.broadinstitute.org/tools/123456/versions/1",
        "id": "v1",
        "is_production": true,
        "images": [
          {
            "registry_host": [
              "registry.hub.docker.com"
            ],
            "image_name": [
              "quay.io/seqware/seqware_full/1.1",
              "ubuntu:latest"
            ],
            "size": 0,
            "updated": "string",
            "checksum": [
              {
                "checksum": "77af4d6b9913e693e8d0b4b294fa62ade6054e6b2f1ffb617ac955dd63fb0182",
                "type": "sha256"
              }
            ],
            "image_type": "Docker"
          }
        ],
        "descriptor_type": [
          "CWL"
        ],
        "descriptor_type_version": "{\n  \"WDL\": [\"1.0\", \"1.1\"],\n  \"CWL\": [\"v1.0.2\"],\n  \"NFL\": [\"DSL2\"]\n}\n",
        "containerfile": true,
        "description": "string",
        "meta_version": "string",
        "verified": true,
        "verified_source": [
          "string"
        ],
        "signed": true,
        "included_apps": [
          "https://bio.tools/tool/mytum.de/SNAP2/1",
          "https://bio.tools/bioexcel_seqqc"
        ]
      }
    ]
  }
]
```

<h3 id="list-all-tools-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|An array of Tools that match the filter.|Inline|

<h3 id="list-all-tools-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[Tool](#schematool)]|false|none|none|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|200|next_page|string||A URL that can be used to reach the next page based on the current offset and page record limit.|
|200|last_page|string||A URL that can be used to reach the last page based on the current page record limit.|
|200|self_link|string||A URL that can be used to return to the current page later.|
|200|current_offset|string||The current start index of the paging used for this result.|
|200|current_limit|integer||The current page record limit used for this result.|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BEARER
</aside>

## Get the tool descriptor for the specified tool

<a id="opIdtoolsIdVersionsVersionIdTypeDescriptorGet"></a>

> Code samples

```bash
curl http://localhost:8080/tools/string/versions/string/CWL/descriptor \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /tools/{id}/versions/{version_id}/{type}/descriptor`

Returns the descriptor for the specified tool (examples include CWL, WDL, Nextflow, Galaxy, or Snakemake documents).

<h3 id="get-the-tool-descriptor-for-the-specified-tool-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|A unique identifier of the tool, scoped to this registry, for example `123456`.|
|type|path|[DescriptorTypeWithPlain](#schemadescriptortypewithplain)|true|The output type of the descriptor. Plain types return the bare descriptor while the "non-plain" types return a descriptor wrapped with metadata.|
|version_id|path|string|true|An identifier of the tool version, scoped to this registry, for example `v1`. We recommend that versions use semantic versioning https://semver.org/spec/v2.0.0.html  (For example, `1.0.0` instead of `develop`)|

#### Enumerated Values

|Parameter|Value|
|---|---|
|type|CWL|
|type|WDL|
|type|NFL|
|type|GALAXY|
|type|SMK|
|type|PLAIN_CWL|
|type|PLAIN_WDL|
|type|PLAIN_NFL|
|type|PLAIN_GALAXY|
|type|PLAIN_SMK|

> Example responses

> 200 Response

```json
{
  "content": "string",
  "checksum": [
    {
      "checksum": "ea2a5db69bd20a42976838790bc29294df3af02b",
      "type": "sha1"
    }
  ],
  "image_type": "Docker",
  "url": {
    "descriptorfile": {
      "url": "https://raw.githubusercontent.com/ICGC-TCGA-PanCancer/pcawg_delly_workflow/ea2a5db69bd20a42976838790bc29294df3af02b/delly_docker/Delly.cwl"
    },
    "containerfile": {
      "url": "https://raw.githubusercontent.com/ICGC-TCGA-PanCancer/pcawg_delly_workflow/c83478829802b4d36374870843821abe1b625a71/delly_docker/Dockerfile"
    }
  }
}
```

> 404 Response

```json
{
  "code": 500,
  "message": "Internal Server Error"
}
```

<h3 id="get-the-tool-descriptor-for-the-specified-tool-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The tool descriptor.|[FileWrapper](#schemafilewrapper)|
|404|Not Found|The tool descriptor can not be found.|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BEARER
</aside>

## Get additional tool descriptor files relative to the main file

<a id="opIdtoolsIdVersionsVersionIdTypeDescriptorRelativePathGet"></a>

> Code samples

```bash
curl http://localhost:8080/tools/string/versions/string/CWL/descriptor/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /tools/{id}/versions/{version_id}/{type}/descriptor/{relative_path}`

Descriptors can often include imports that refer to additional descriptors. This returns additional descriptors for the specified tool in the same or other directories that can be reached as a relative path. This endpoint can be useful for workflow engine implementations like cwltool to programmatically download all the descriptors for a tool and run it. This can optionally include other files described with FileWrappers such as test parameters and containerfiles.

<h3 id="get-additional-tool-descriptor-files-relative-to-the-main-file-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|A unique identifier of the tool, scoped to this registry, for example `123456`.|
|type|path|[DescriptorTypeWithPlain](#schemadescriptortypewithplain)|true|The output type of the descriptor. Plain types return the bare descriptor while the "non-plain" types return a descriptor wrapped with metadata.|
|version_id|path|string|true|An identifier of the tool version, scoped to this registry, for example `v1`. We recommend that versions use semantic versioning https://semver.org/spec/v2.0.0.html  (For example, `1.0.0` instead of `develop`)|
|relative_path|path|string|true|A relative path to the additional file (same directory or subdirectories), for example 'foo.cwl' would return a 'foo.cwl' from the same directory as the main descriptor. 'nestedDirectory/foo.cwl' would return the file  from a nested subdirectory.  Unencoded paths such 'sampleDirectory/foo.cwl' should also be allowed.|

#### Enumerated Values

|Parameter|Value|
|---|---|
|type|CWL|
|type|WDL|
|type|NFL|
|type|GALAXY|
|type|SMK|
|type|PLAIN_CWL|
|type|PLAIN_WDL|
|type|PLAIN_NFL|
|type|PLAIN_GALAXY|
|type|PLAIN_SMK|

> Example responses

> 200 Response

```json
{
  "content": "string",
  "checksum": [
    {
      "checksum": "ea2a5db69bd20a42976838790bc29294df3af02b",
      "type": "sha1"
    }
  ],
  "image_type": "Docker",
  "url": {
    "descriptorfile": {
      "url": "https://raw.githubusercontent.com/ICGC-TCGA-PanCancer/pcawg_delly_workflow/ea2a5db69bd20a42976838790bc29294df3af02b/delly_docker/Delly.cwl"
    },
    "containerfile": {
      "url": "https://raw.githubusercontent.com/ICGC-TCGA-PanCancer/pcawg_delly_workflow/c83478829802b4d36374870843821abe1b625a71/delly_docker/Dockerfile"
    }
  }
}
```

> 404 Response

```json
{
  "code": 500,
  "message": "Internal Server Error"
}
```

<h3 id="get-additional-tool-descriptor-files-relative-to-the-main-file-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The tool descriptor.|[FileWrapper](#schemafilewrapper)|
|404|Not Found|The tool can not be output in the specified type.|[Error](#schemaerror)|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BEARER
</aside>

## Get a list of test JSONs

<a id="opIdtoolsIdVersionsVersionIdTypeTestsGet"></a>

> Code samples

```bash
curl http://localhost:8080/tools/string/versions/string/CWL/tests \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /tools/{id}/versions/{version_id}/{type}/tests`

Get a list of test JSONs (these allow you to execute the tool successfully) suitable for use with this descriptor type.

<h3 id="get-a-list-of-test-jsons-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|A unique identifier of the tool, scoped to this registry, for example `123456`.|
|type|path|[DescriptorTypeWithPlain](#schemadescriptortypewithplain)|true|The output type of the descriptor. Plain types return the bare descriptor while the "non-plain" types return a descriptor wrapped with metadata.|
|version_id|path|string|true|An identifier of the tool version, scoped to this registry, for example `v1`. We recommend that versions use semantic versioning https://semver.org/spec/v2.0.0.html  (For example, `1.0.0` instead of `develop`)|

#### Enumerated Values

|Parameter|Value|
|---|---|
|type|CWL|
|type|WDL|
|type|NFL|
|type|GALAXY|
|type|SMK|
|type|PLAIN_CWL|
|type|PLAIN_WDL|
|type|PLAIN_NFL|
|type|PLAIN_GALAXY|
|type|PLAIN_SMK|

> Example responses

> 200 Response

```json
[
  {
    "content": "string",
    "checksum": [
      {
        "checksum": "ea2a5db69bd20a42976838790bc29294df3af02b",
        "type": "sha1"
      }
    ],
    "image_type": "Docker",
    "url": {
      "descriptorfile": {
        "url": "https://raw.githubusercontent.com/ICGC-TCGA-PanCancer/pcawg_delly_workflow/ea2a5db69bd20a42976838790bc29294df3af02b/delly_docker/Delly.cwl"
      },
      "containerfile": {
        "url": "https://raw.githubusercontent.com/ICGC-TCGA-PanCancer/pcawg_delly_workflow/c83478829802b4d36374870843821abe1b625a71/delly_docker/Dockerfile"
      }
    }
  }
]
```

> 404 Response

```json
{
  "code": 500,
  "message": "Internal Server Error"
}
```

<h3 id="get-a-list-of-test-jsons-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The tool test JSON response.|Inline|
|404|Not Found|The tool can not be output in the specified type.|[Error](#schemaerror)|

<h3 id="get-a-list-of-test-jsons-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[FileWrapper](#schemafilewrapper)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BEARER
</aside>

## Get a list of objects that contain the relative path and file type

<a id="opIdtoolsIdVersionsVersionIdTypeFilesGet"></a>

> Code samples

```bash
curl http://localhost:8080/tools/string/versions/string/CWL/files \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /tools/{id}/versions/{version_id}/{type}/files`

Get a list of objects that contain the relative path and file type. The descriptors are intended for use with the /tools/{id}/versions/{version_id}/{type}/descriptor/{relative_path} endpoint. Returns a zip file of all files when format=zip is specified.

<h3 id="get-a-list-of-objects-that-contain-the-relative-path-and-file-type-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|A unique identifier of the tool, scoped to this registry, for example `123456`.|
|type|path|[DescriptorType](#schemadescriptortype)|true|The output type of the descriptor.|
|version_id|path|string|true|An identifier of the tool version, scoped to this registry, for example `v1`. We recommend that versions use semantic versioning https://semver.org/spec/v2.0.0.html  (For example, `1.0.0` instead of `develop`)|
|format|query|string|false|Returns a zip file of all files when format=zip is specified.|

#### Enumerated Values

|Parameter|Value|
|---|---|
|type|CWL|
|type|WDL|
|type|NFL|
|type|GALAXY|
|type|SMK|
|format|zip|

> Example responses

> 200 Response

```json
[
  {
    "path": "string",
    "file_type": "TEST_FILE",
    "checksum": {
      "checksum": "string",
      "type": "string"
    }
  }
]
```

> 404 Response

```json
{
  "code": 500,
  "message": "Internal Server Error"
}
```

<h3 id="get-a-list-of-objects-that-contain-the-relative-path-and-file-type-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The array of File JSON responses.|Inline|
|404|Not Found|The tool can not be output in the specified type.|[Error](#schemaerror)|

<h3 id="get-a-list-of-objects-that-contain-the-relative-path-and-file-type-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[ToolFile](#schematoolfile)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BEARER
</aside>

## Get the container specification(s) for the specified image.

<a id="opIdtoolsIdVersionsVersionIdContainerfileGet"></a>

> Code samples

```bash
curl http://localhost:8080/tools/string/versions/string/containerfile \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /tools/{id}/versions/{version_id}/containerfile`

Returns the container specifications(s) for the specified image. For example, a CWL CommandlineTool can be associated with one specification for a container, a CWL Workflow can be associated with multiple specifications for containers.

<h3 id="get-the-container-specifications-for-the-specified-image-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|A unique identifier of the tool, scoped to this registry, for example `123456`.|
|version_id|path|string|true|An identifier of the tool version, scoped to this registry, for example `v1`. We recommend that versions use semantic versioning https://semver.org/spec/v2.0.0.html  (For example, `1.0.0` instead of `develop`)|

> Example responses

> 200 Response

```json
[
  {
    "content": "string",
    "checksum": [
      {
        "checksum": "ea2a5db69bd20a42976838790bc29294df3af02b",
        "type": "sha1"
      }
    ],
    "image_type": "Docker",
    "url": {
      "descriptorfile": {
        "url": "https://raw.githubusercontent.com/ICGC-TCGA-PanCancer/pcawg_delly_workflow/ea2a5db69bd20a42976838790bc29294df3af02b/delly_docker/Delly.cwl"
      },
      "containerfile": {
        "url": "https://raw.githubusercontent.com/ICGC-TCGA-PanCancer/pcawg_delly_workflow/c83478829802b4d36374870843821abe1b625a71/delly_docker/Dockerfile"
      }
    }
  }
]
```

> 404 Response

```json
{
  "code": 500,
  "message": "Internal Server Error"
}
```

<h3 id="get-the-container-specifications-for-the-specified-image-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The tool payload.|Inline|
|404|Not Found|There are no container specifications for this tool.|[Error](#schemaerror)|

<h3 id="get-the-container-specifications-for-the-specified-image-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[FileWrapper](#schemafilewrapper)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BEARER
</aside>

## List all tool types

<a id="opIdtoolClassesGet"></a>

> Code samples

```bash
curl http://localhost:8080/toolClasses \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /toolClasses`

This endpoint returns all tool-classes available.


> Example responses

> 200 Response

```json
[
  {
    "id": "string",
    "name": "string",
    "description": "string"
  }
]
```

<h3 id="list-all-tool-types-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A list of potential tool classes.|Inline|

<h3 id="list-all-tool-types-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[ToolClass](#schematoolclass)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
BEARER
</aside>

<h1 id="ga4gh-tool-discovery-api-service-info">service-info</h1>

## Show information about this service. It is assumed that removing this endpoint from a URL will result in a valid URL to query against

<a id="opIdgetServiceInfo"></a>

> Code samples

```bash
curl http://localhost:8080/service-info \
  -H 'Accept: application/json'
```

`GET /service-info`

> Example responses

> 200 Response

```json
{
  "id": "org.ga4gh.myservice",
  "name": "My project",
  "type": {
    "group": "org.ga4gh",
    "artifact": "beacon",
    "version": "1.0.0"
  },
  "description": "This service provides...",
  "organization": {
    "name": "My organization",
    "url": "https://example.com"
  },
  "contactUrl": "mailto:support@example.com",
  "documentationUrl": "https://docs.myservice.example.com",
  "createdAt": "2019-06-04T12:58:19Z",
  "updatedAt": "2019-06-04T12:58:19Z",
  "environment": "test",
  "version": "1.0.0"
}
```

<h3 id="show-information-about-this-service-it-is-assumed-that-removing-this-endpoint-from-a-url-will-result-in-a-valid-url-to-query-against-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A successful operation to request the service information about this running service.|Inline|

<h3 id="show-information-about-this-service-it-is-assumed-that-removing-this-endpoint-from-a-url-will-result-in-a-valid-url-to-query-against-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|true|none|Unique ID of this service. Reverse domain name notation is recommended, though not required. The identifier should attempt to be globally unique so it can be used in downstream aggregator services e.g. Service Registry.|
|name|string|true|none|Name of this service. Should be human readable.|
|type|object|true|none|Type of a GA4GH service|
|» group|string|true|none|Namespace in reverse domain name format. Use `org.ga4gh` for implementations compliant with official GA4GH specifications. For services with custom APIs not standardized by GA4GH, or implementations diverging from official GA4GH specifications, use a different namespace (e.g. your organization's reverse domain name).|
|» artifact|string|true|none|Name of the API or GA4GH specification implemented. Official GA4GH types should be assigned as part of standards approval process. Custom artifacts are supported.|
|» version|string|true|none|Version of the API or specification. GA4GH specifications use semantic versioning.|
|description|string|false|none|Description of the service. Should be human readable and provide information about the service.|
|organization|object|true|none|Organization providing the service|
|» name|string|true|none|Name of the organization responsible for the service|
|» url|string(uri)|true|none|URL of the website of the organization (RFC 3986 format)|
|contactUrl|string(uri)|false|none|URL of the contact for the provider of this service, e.g. a link to a contact form (RFC 3986 format), or an email (RFC 2368 format).|
|documentationUrl|string(uri)|false|none|URL of the documentation of this service (RFC 3986 format). This should help someone learn how to use your service, including any specifics required to access data, e.g. authentication.|
|createdAt|string(date-time)|false|none|Timestamp describing when the service was first deployed and available (RFC 3339 format)|
|updatedAt|string(date-time)|false|none|Timestamp describing when the service was last updated (RFC 3339 format)|
|environment|string|false|none|Environment the service is running in. Use this to distinguish between production, development and testing/staging deployments. Suggested values are prod, test, dev, staging. However this is advised and not enforced.|
|version|string|true|none|Version of the service being described. Semantic versioning is recommended, but other identifiers, such as dates or commit hashes, are also allowed. The version should be changed whenever the service is updated.|

<aside class="success">
This operation does not require authentication
</aside>

# Schemas

<h2 id="tocS_Checksum">Checksum</h2>
<!-- backwards compatibility -->
<a id="schemachecksum"></a>
<a id="schema_Checksum"></a>
<a id="tocSchecksum"></a>
<a id="tocschecksum"></a>

```json
{
  "checksum": "string",
  "type": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|checksum|string|true|none|The hex-string encoded checksum for the data. |
|type|string|true|none|The digest method used to create the checksum.<br>The value (e.g. `sha-256`) SHOULD be listed as `Hash Name String` in the https://github.com/ga4gh-discovery/ga4gh-checksum/blob/master/hash-alg.csv[GA4GH Checksum Hash Algorithm Registry].<br>Other values MAY be used, as long as implementors are aware of the issues discussed in https://tools.ietf.org/html/rfc6920#section-9.4[RFC6920].<br>GA4GH may provide more explicit guidance for use of non-IANA-registered algorithms in the future.|

<h2 id="tocS_ToolFile">ToolFile</h2>
<!-- backwards compatibility -->
<a id="schematoolfile"></a>
<a id="schema_ToolFile"></a>
<a id="tocStoolfile"></a>
<a id="tocstoolfile"></a>

```json
{
  "path": "string",
  "file_type": "TEST_FILE",
  "checksum": {
    "checksum": "string",
    "type": "string"
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|path|string|false|none|Relative path of the file.  A descriptor's path can be used with the GA4GH .../{type}/descriptor/{relative_path} endpoint.|
|file_type|string|false|none|none|
|checksum|[Checksum](#schemachecksum)|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|file_type|TEST_FILE|
|file_type|PRIMARY_DESCRIPTOR|
|file_type|SECONDARY_DESCRIPTOR|
|file_type|CONTAINERFILE|
|file_type|OTHER|

<h2 id="tocS_ToolClass">ToolClass</h2>
<!-- backwards compatibility -->
<a id="schematoolclass"></a>
<a id="schema_ToolClass"></a>
<a id="tocStoolclass"></a>
<a id="tocstoolclass"></a>

```json
{
  "id": "string",
  "name": "string",
  "description": "string"
}
```

Describes a class (type) of tool allowing us to categorize workflows, tasks, and maybe even other entities (such as services) separately.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|false|none|The unique identifier for the class.|
|name|string|false|none|A short friendly name for the class.|
|description|string|false|none|A longer explanation of what this class is and what it can accomplish.|

<h2 id="tocS_Tool">Tool</h2>
<!-- backwards compatibility -->
<a id="schematool"></a>
<a id="schema_Tool"></a>
<a id="tocStool"></a>
<a id="tocstool"></a>

```json
{
  "url": "http://agora.broadinstitute.org/tools/123456",
  "id": 123456,
  "aliases": [
    [
      "630d31c3-381e-488d-b639-ce5d047a0142",
      "dockstore.org:630d31c3-381e-488d-b639-ce5d047a0142",
      "bio.tools:630d31c3-381e-488d-b639-ce5d047a0142"
    ]
  ],
  "organization": "string",
  "name": "string",
  "toolclass": {
    "id": "string",
    "name": "string",
    "description": "string"
  },
  "description": "string",
  "meta_version": "string",
  "has_checker": true,
  "checker_url": "string",
  "versions": [
    {
      "author": [
        "string"
      ],
      "name": "string",
      "url": "http://agora.broadinstitute.org/tools/123456/versions/1",
      "id": "v1",
      "is_production": true,
      "images": [
        {
          "registry_host": [
            "registry.hub.docker.com"
          ],
          "image_name": [
            "quay.io/seqware/seqware_full/1.1",
            "ubuntu:latest"
          ],
          "size": 0,
          "updated": "string",
          "checksum": [
            {
              "checksum": "77af4d6b9913e693e8d0b4b294fa62ade6054e6b2f1ffb617ac955dd63fb0182",
              "type": "sha256"
            }
          ],
          "image_type": "Docker"
        }
      ],
      "descriptor_type": [
        "CWL"
      ],
      "descriptor_type_version": "{\n  \"WDL\": [\"1.0\", \"1.1\"],\n  \"CWL\": [\"v1.0.2\"],\n  \"NFL\": [\"DSL2\"]\n}\n",
      "containerfile": true,
      "description": "string",
      "meta_version": "string",
      "verified": true,
      "verified_source": [
        "string"
      ],
      "signed": true,
      "included_apps": [
        "https://bio.tools/tool/mytum.de/SNAP2/1",
        "https://bio.tools/bioexcel_seqqc"
      ]
    }
  ]
}
```

A tool (or described tool) is defined as a tuple of a descriptor file (which potentially consists of multiple files), a set of container images, and a set of instructions for creating those images.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|url|string|true|none|The URL for this tool in this registry.|
|id|string|true|none|A unique identifier of the tool, scoped to this registry.|
|aliases|[string]|false|none|Support for this parameter is optional for tool registries that support aliases.<br>A list of strings that can be used to identify this tool which could be  straight up URLs. <br>This can be used to expose alternative ids (such as GUIDs) for a tool<br>for registries. Can be used to match tools across registries.|
|organization|string|true|none|The organization that published the image.|
|name|string|false|none|The name of the tool.|
|toolclass|[ToolClass](#schematoolclass)|true|none|Describes a class (type) of tool allowing us to categorize workflows, tasks, and maybe even other entities (such as services) separately.|
|description|string|false|none|The description of the tool.|
|meta_version|string|false|none|The version of this tool in the registry. Iterates when fields like the description, author, etc. are updated.|
|has_checker|boolean|false|none|Whether this tool has a checker tool associated with it.|
|checker_url|string|false|none|Optional url to the checker tool that will exit successfully if this tool produced the expected result given test data.|
|versions|[[ToolVersion](#schematoolversion)]|true|none|A list of versions for this tool. For tools with many versions, registries may return only a subset of versions here. Use `/tools/{id}/versions` to retrieve the complete, paginated list of versions.|

<h2 id="tocS_ToolVersion">ToolVersion</h2>
<!-- backwards compatibility -->
<a id="schematoolversion"></a>
<a id="schema_ToolVersion"></a>
<a id="tocStoolversion"></a>
<a id="tocstoolversion"></a>

```json
{
  "author": [
    "string"
  ],
  "name": "string",
  "url": "http://agora.broadinstitute.org/tools/123456/versions/1",
  "id": "v1",
  "is_production": true,
  "images": [
    {
      "registry_host": [
        "registry.hub.docker.com"
      ],
      "image_name": [
        "quay.io/seqware/seqware_full/1.1",
        "ubuntu:latest"
      ],
      "size": 0,
      "updated": "string",
      "checksum": [
        {
          "checksum": "77af4d6b9913e693e8d0b4b294fa62ade6054e6b2f1ffb617ac955dd63fb0182",
          "type": "sha256"
        }
      ],
      "image_type": "Docker"
    }
  ],
  "descriptor_type": [
    "CWL"
  ],
  "descriptor_type_version": "{\n  \"WDL\": [\"1.0\", \"1.1\"],\n  \"CWL\": [\"v1.0.2\"],\n  \"NFL\": [\"DSL2\"]\n}\n",
  "containerfile": true,
  "description": "string",
  "meta_version": "string",
  "verified": true,
  "verified_source": [
    "string"
  ],
  "signed": true,
  "included_apps": [
    "https://bio.tools/tool/mytum.de/SNAP2/1",
    "https://bio.tools/bioexcel_seqqc"
  ]
}
```

A tool version describes a particular iteration of a tool as described by a reference to a specific image and/or documents.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|author|[string]|false|none|Contact information for the author of this version of the tool in the registry. (More complex authorship information is handled by the descriptor).|
|name|string|false|none|The name of the version.|
|url|string|true|none|The URL for this tool version in this registry.|
|id|string|true|none|An identifier of the version of this tool for this particular tool registry.|
|is_production|boolean|false|none|This version of a tool is guaranteed to not change over time (for example, a  tool built from a tag in git as opposed to a branch). A production quality tool  is required to have a checksum|
|images|[[ImageData](#schemaimagedata)]|false|none|All known docker images (and versions/hashes) used by this tool. If the tool has to evaluate any of the docker images strings at runtime, those ones cannot be reported here.|
|descriptor_type|[[DescriptorType](#schemadescriptortype)]|false|none|The type (or types) of descriptors available.|
|descriptor_type_version|object|false|none|A map providing information about the language versions used in this tool. The keys should be the same values used in the `descriptor_type` field, and the value should be an array of all the language versions used for the given `descriptor_type`. Depending on the `descriptor_type` (e.g. CWL) multiple version values may be used in a single tool.|
|containerfile|boolean|false|none|Reports if this tool has a containerfile available. (For Docker-based tools, this would indicate the presence of a Dockerfile)|
|description|string|false|none|The description of the tool version. This allows for documentation of a specific tool version as a tool evolves over time.|
|meta_version|string|false|none|The version of this tool version in the registry. Iterates when fields like the description, author, etc. are updated.|
|verified|boolean|false|none|Reports whether this tool has been verified by a specific organization or individual.|
|verified_source|[string]|false|none|Source of metadata that can support a verified tool, such as an email or URL.|
|signed|boolean|false|none|Reports whether this version of the tool has been signed.|
|included_apps|[string]|false|none|An array of IDs for the applications that are stored inside this tool.|

#### Enumerated Values

|Property|Value|
|---|---|
|descriptor_type|CWL|
|descriptor_type|WDL|
|descriptor_type|NFL|
|descriptor_type|GALAXY|
|descriptor_type|SMK|

<h2 id="tocS_ImageData">ImageData</h2>
<!-- backwards compatibility -->
<a id="schemaimagedata"></a>
<a id="schema_ImageData"></a>
<a id="tocSimagedata"></a>
<a id="tocsimagedata"></a>

```json
{
  "registry_host": [
    "registry.hub.docker.com"
  ],
  "image_name": [
    "quay.io/seqware/seqware_full/1.1",
    "ubuntu:latest"
  ],
  "size": 0,
  "updated": "string",
  "checksum": [
    {
      "checksum": "77af4d6b9913e693e8d0b4b294fa62ade6054e6b2f1ffb617ac955dd63fb0182",
      "type": "sha256"
    }
  ],
  "image_type": "Docker"
}
```

Describes one container image.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|registry_host|string|false|none|A docker registry or a URL to a Singularity registry. Used along with image_name to locate a specific image.|
|image_name|string|false|none|Used in conjunction with a registry_url if provided to locate images.|
|size|integer|false|none|Size of the container in bytes.|
|updated|string|false|none|Last time the container was updated.|
|checksum|[[Checksum](#schemachecksum)]|false|none|A production (immutable) tool version is required to have a hashcode. Not required otherwise, but might be useful to detect changes.  This exposes the hashcode for specific image versions to verify that the container version pulled is actually the version that was indexed by the registry.|
|image_type|[ImageType](#schemaimagetype)|false|none|Indicates what kind of container is this image is.|

#### Enumerated Values

|Property|Value|
|---|---|
|image_type|Docker|
|image_type|Singularity|
|image_type|Conda|

<h2 id="tocS_ImageType">ImageType</h2>
<!-- backwards compatibility -->
<a id="schemaimagetype"></a>
<a id="schema_ImageType"></a>
<a id="tocSimagetype"></a>
<a id="tocsimagetype"></a>

```json
"Docker"
```

Indicates what kind of container is this image is.

<h2 id="tocS_DescriptorType">DescriptorType</h2>
<!-- backwards compatibility -->
<a id="schemadescriptortype"></a>
<a id="schema_DescriptorType"></a>
<a id="tocSdescriptortype"></a>
<a id="tocsdescriptortype"></a>

```json
"CWL"
```

The type of descriptor that represents this version of the tool. Note that these files can also include associated Docker/container files  and test parameters that further describe a version of a tool.

<h2 id="tocS_DescriptorTypeVersion">DescriptorTypeVersion</h2>
<!-- backwards compatibility -->
<a id="schemadescriptortypeversion"></a>
<a id="schema_DescriptorTypeVersion"></a>
<a id="tocSdescriptortypeversion"></a>
<a id="tocsdescriptortypeversion"></a>

```json
"string"
```

The language version for a given descriptor type. The version should correspond to the actual declared version of the descriptor. For example, tools defined in CWL could have a version of `v1.0.2` whereas WDL tools may have a version of `1.0` or `draft-2`

<h2 id="tocS_DescriptorTypeWithPlain">DescriptorTypeWithPlain</h2>
<!-- backwards compatibility -->
<a id="schemadescriptortypewithplain"></a>
<a id="schema_DescriptorTypeWithPlain"></a>
<a id="tocSdescriptortypewithplain"></a>
<a id="tocsdescriptortypewithplain"></a>

```json
"CWL"
```

The output type of the descriptor. Plain types return the raw text while the "non-plain" types return the application/json

<h2 id="tocS_FileWrapper">FileWrapper</h2>
<!-- backwards compatibility -->
<a id="schemafilewrapper"></a>
<a id="schema_FileWrapper"></a>
<a id="tocSfilewrapper"></a>
<a id="tocsfilewrapper"></a>

```json
{
  "content": "string",
  "checksum": [
    {
      "checksum": "ea2a5db69bd20a42976838790bc29294df3af02b",
      "type": "sha1"
    }
  ],
  "image_type": "Docker",
  "url": {
    "descriptorfile": {
      "url": "https://raw.githubusercontent.com/ICGC-TCGA-PanCancer/pcawg_delly_workflow/ea2a5db69bd20a42976838790bc29294df3af02b/delly_docker/Delly.cwl"
    },
    "containerfile": {
      "url": "https://raw.githubusercontent.com/ICGC-TCGA-PanCancer/pcawg_delly_workflow/c83478829802b4d36374870843821abe1b625a71/delly_docker/Dockerfile"
    }
  }
}
```

A file provides content for one of
- A tool descriptor is a metadata document that describes one or more tools.
- A tool document that describes how to test with one or more sample test
JSON.
- A containerfile is a document that describes how to build a particular
container image. Examples include Dockerfiles for creating Docker images
and Singularity recipes for Singularity images

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|content|string|false|none|The content of the file itself. One of url or content is required.|
|checksum|[[Checksum](#schemachecksum)]|false|none|A production (immutable) tool version is required to have a hashcode. Not required otherwise, but might be useful to detect changes. |
|image_type|[ImageType](#schemaimagetype) \| [DescriptorType](#schemadescriptortype)|false|none|Optionally return additional information on the type of file this is|
|url|string|false|none|Optional url to the underlying content, should include version information, and can include a git hash.  Note that this URL should resolve to the raw unwrapped content that would otherwise be available in content. One of url or content is required.|

<h2 id="tocS_Error">Error</h2>
<!-- backwards compatibility -->
<a id="schemaerror"></a>
<a id="schema_Error"></a>
<a id="tocSerror"></a>
<a id="tocserror"></a>

```json
{
  "code": 500,
  "message": "Internal Server Error"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|integer(int32)|true|none|none|
|message|string|false|none|none|
