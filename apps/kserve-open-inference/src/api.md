<h1 id="data-plane">Data Plane v2.0</h1>

> Scroll down for code samples, example requests and responses. Select a language for code samples from the tabs above or the mobile navigation menu.

https://github.com/kserve/open-inference-protocol/blob/main/specification/protocol/inference_rest.md

License: <a href="https://www.apache.org/licenses/LICENSE-2.0">Apache 2.0</a>

<h1 id="data-plane-default">Default</h1>

## Server Live

<a id="opIdget-v2-health-live"></a>

> Code samples

```bash
curl http://localhost:8000/v2/health/live
```

`GET /v2/health/live`

The “server live” API indicates if the inference server is able to receive and respond to metadata and inference requests. The “server live” API can be used directly to implement the Kubernetes livenessProbe.

<h3 id="server-live-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|None|

<aside class="success">
This operation does not require authentication
</aside>

## Server Ready

<a id="opIdget-v2-health-ready"></a>

> Code samples

```bash
curl http://localhost:8000/v2/health/ready
```

`GET /v2/health/ready`

The “server ready” health API indicates if all the models are ready for inferencing. The “server ready” health API can be used directly to implement the Kubernetes readinessProbe.

<h3 id="server-ready-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|None|

<aside class="success">
This operation does not require authentication
</aside>

## Model Ready

<a id="opIdget-v2-models-$-modelName-versions-$-modelVersion-ready"></a>

> Code samples

```bash
curl 'http://localhost:8000/v2/models/$string/versions/$string/ready'
```

`GET /v2/models/${MODEL_NAME}/versions/${MODEL_VERSION}/ready`

The “model ready” health API indicates if a specific model is ready for inferencing. The model name and (optionally) version must be available in the URL. If a version is not provided the server may choose a version based on its own policies.

<h3 id="model-ready-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|MODEL_NAME|path|string|true|none|
|MODEL_VERSION|path|string|true|none|

<h3 id="model-ready-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|None|

<aside class="success">
This operation does not require authentication
</aside>

## Server Metadata

<a id="opIdget-v2"></a>

> Code samples

```bash
curl http://localhost:8000/v2/ \
  -H 'Accept: application/json'
```

`GET /v2/`

The server metadata endpoint provides information about the server. A server metadata request is made with an HTTP GET to a server metadata endpoint. In the corresponding response the HTTP body contains the [Server Metadata Response JSON Object](#server-metadata-response-json-object) or the [Server Metadata Response JSON Error Object](#server-metadata-response-json-error-object).

> Example responses

> 200 Response

```json
{
  "name": "string",
  "version": "string",
  "extensions": [
    "string"
  ]
}
```

> 400 Response

```json
{
  "error": "string"
}
```

<h3 id="server-metadata-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|[metadata_server_response](#schemametadata_server_response)|
|400|Bad Request|Bad Request|[metadata_server_error_response](#schemametadata_server_error_response)|

<aside class="success">
This operation does not require authentication
</aside>

## Model Metadata

<a id="opIdget-v2-models-$-modelName-versions-$-modelVersion"></a>

> Code samples

```bash
curl 'http://localhost:8000/v2/models/$string/versions/$string' \
  -H 'Accept: application/json'
```

`GET /v2/models/${MODEL_NAME}/versions/${MODEL_VERSION}`

The per-model metadata endpoint provides information about a model. A model metadata request is made with an HTTP GET to a model metadata endpoint. In the corresponding response the HTTP body contains the [Model Metadata Response JSON Object](#model-metadata-response-json-object) or the [Model Metadata Response JSON Error Object](#model-metadata-response-json-error-object). The model name and (optionally) version must be available in the URL. If a version is not provided the server may choose a version based on its own policies or return an error.

<h3 id="model-metadata-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|MODEL_NAME|path|string|true|none|
|MODEL_VERSION|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "name": "string",
  "versions": [
    "string"
  ],
  "platform": "string",
  "inputs": [
    {
      "name": "string",
      "datatype": "string",
      "shape": [
        0
      ]
    }
  ],
  "outputs": [
    {
      "name": "string",
      "datatype": "string",
      "shape": [
        0
      ]
    }
  ],
  "properties": {
    "property1": "string",
    "property2": "string"
  }
}
```

<h3 id="model-metadata-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|[metadata_model_response](#schemametadata_model_response)|

<aside class="success">
This operation does not require authentication
</aside>

## Inference

<a id="opIdpost-v2-models-$-MODEL_NAME-versions-$-MODEL_VERSION-infer"></a>

> Code samples

```bash
curl 'http://localhost:8000/v2/models/$string/versions/$string/infer' \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "id": "string",
    "parameters": {},
    "inputs": [
      {
        "name": "string",
        "shape": [
          0
        ],
        "datatype": "string",
        "parameters": {},
        "data": [
          {}
        ]
      }
    ],
    "outputs": [
      {
        "name": "string",
        "parameters": {}
      }
    ]
  }'
```

`POST /v2/models/${MODEL_NAME}/versions/${MODEL_VERSION}/infer`

An inference request is made with an HTTP POST to an inference endpoint. In the request the HTTP body contains the [Inference Request JSON Object](#inference-request-json-object). In the corresponding response the HTTP body contains the [Inference Response JSON Object](#inference-response-json-object) or [Inference Response JSON Error Object](#inference-response-json-error-object). See [Inference Request Examples](#inference-request-examples) for some example HTTP/REST requests and responses.

> Body parameter

```json
{
  "id": "string",
  "parameters": {},
  "inputs": [
    {
      "name": "string",
      "shape": [
        0
      ],
      "datatype": "string",
      "parameters": {},
      "data": [
        {}
      ]
    }
  ],
  "outputs": [
    {
      "name": "string",
      "parameters": {}
    }
  ]
}
```

<h3 id="inference-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|MODEL_NAME|path|string|true|none|
|MODEL_VERSION|path|string|true|none|
|body|body|[inference_request](#schemainference_request)|false|none|
|» id|body|string|false|none|
|» parameters|body|[parameters](#schemaparameters)|false|none|
|» inputs|body|[[request_input](#schemarequest_input)]|true|none|
|» outputs|body|[[request_output](#schemarequest_output)]|false|none|

> Example responses

> 200 Response

```json
{
  "model_name": "string",
  "model_version": "string",
  "id": "string",
  "parameters": {},
  "outputs": [
    {
      "name": "string",
      "shape": [
        0
      ],
      "datatype": "string",
      "parameters": {},
      "data": [
        {}
      ]
    }
  ]
}
```

> 400 Response

```json
{
  "error": "string"
}
```

<h3 id="inference-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|[inference_response](#schemainference_response)|
|400|Bad Request|Bad Request|[inference_error_response](#schemainference_error_response)|

<aside class="success">
This operation does not require authentication
</aside>

# Schemas

<h2 id="tocS_metadata_server_response">metadata_server_response</h2>
<!-- backwards compatibility -->
<a id="schemametadata_server_response"></a>
<a id="schema_metadata_server_response"></a>
<a id="tocSmetadata_server_response"></a>
<a id="tocsmetadata_server_response"></a>

```json
{
  "name": "string",
  "version": "string",
  "extensions": [
    "string"
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|true|none|none|
|version|string|true|none|none|
|extensions|[string]|true|none|none|

<h2 id="tocS_metadata_server_error_response">metadata_server_error_response</h2>
<!-- backwards compatibility -->
<a id="schemametadata_server_error_response"></a>
<a id="schema_metadata_server_error_response"></a>
<a id="tocSmetadata_server_error_response"></a>
<a id="tocsmetadata_server_error_response"></a>

```json
{
  "error": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|error|string|true|none|none|

<h2 id="tocS_metadata_model_response">metadata_model_response</h2>
<!-- backwards compatibility -->
<a id="schemametadata_model_response"></a>
<a id="schema_metadata_model_response"></a>
<a id="tocSmetadata_model_response"></a>
<a id="tocsmetadata_model_response"></a>

```json
{
  "name": "string",
  "versions": [
    "string"
  ],
  "platform": "string",
  "inputs": [
    {
      "name": "string",
      "datatype": "string",
      "shape": [
        0
      ]
    }
  ],
  "outputs": [
    {
      "name": "string",
      "datatype": "string",
      "shape": [
        0
      ]
    }
  ],
  "properties": {
    "property1": "string",
    "property2": "string"
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|true|none|none|
|versions|[string]|false|none|none|
|platform|string|true|none|none|
|inputs|[[metadata_tensor](#schemametadata_tensor)]|false|none|none|
|outputs|[[metadata_tensor](#schemametadata_tensor)]|false|none|none|
|properties|object|false|none|none|

<h2 id="tocS_metadata_tensor">metadata_tensor</h2>
<!-- backwards compatibility -->
<a id="schemametadata_tensor"></a>
<a id="schema_metadata_tensor"></a>
<a id="tocSmetadata_tensor"></a>
<a id="tocsmetadata_tensor"></a>

```json
{
  "name": "string",
  "datatype": "string",
  "shape": [
    0
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|true|none|none|
|datatype|string|true|none|none|
|shape|[integer]|true|none|none|

<h2 id="tocS_metadata_model_error_response">metadata_model_error_response</h2>
<!-- backwards compatibility -->
<a id="schemametadata_model_error_response"></a>
<a id="schema_metadata_model_error_response"></a>
<a id="tocSmetadata_model_error_response"></a>
<a id="tocsmetadata_model_error_response"></a>

```json
{
  "error": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|error|string|true|none|none|

<h2 id="tocS_inference_request">inference_request</h2>
<!-- backwards compatibility -->
<a id="schemainference_request"></a>
<a id="schema_inference_request"></a>
<a id="tocSinference_request"></a>
<a id="tocsinference_request"></a>

```json
{
  "id": "string",
  "parameters": {},
  "inputs": [
    {
      "name": "string",
      "shape": [
        0
      ],
      "datatype": "string",
      "parameters": {},
      "data": [
        {}
      ]
    }
  ],
  "outputs": [
    {
      "name": "string",
      "parameters": {}
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|false|none|none|
|parameters|[parameters](#schemaparameters)|false|none|none|
|inputs|[[request_input](#schemarequest_input)]|true|none|none|
|outputs|[[request_output](#schemarequest_output)]|false|none|none|

<h2 id="tocS_parameters">parameters</h2>
<!-- backwards compatibility -->
<a id="schemaparameters"></a>
<a id="schema_parameters"></a>
<a id="tocSparameters"></a>
<a id="tocsparameters"></a>

```json
{}
```

<h2 id="tocS_request_input">request_input</h2>
<!-- backwards compatibility -->
<a id="schemarequest_input"></a>
<a id="schema_request_input"></a>
<a id="tocSrequest_input"></a>
<a id="tocsrequest_input"></a>

```json
{
  "name": "string",
  "shape": [
    0
  ],
  "datatype": "string",
  "parameters": {},
  "data": [
    {}
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|true|none|none|
|shape|[integer]|true|none|none|
|datatype|string|true|none|none|
|parameters|[parameters](#schemaparameters)|false|none|none|
|data|[tensor_data](#schematensor_data)|true|none|none|

<h2 id="tocS_tensor_data">tensor_data</h2>
<!-- backwards compatibility -->
<a id="schematensor_data"></a>
<a id="schema_tensor_data"></a>
<a id="tocStensor_data"></a>
<a id="tocstensor_data"></a>

```json
[
  [
    {}
  ]
]
```

<h2 id="tocS_request_output">request_output</h2>
<!-- backwards compatibility -->
<a id="schemarequest_output"></a>
<a id="schema_request_output"></a>
<a id="tocSrequest_output"></a>
<a id="tocsrequest_output"></a>

```json
{
  "name": "string",
  "parameters": {}
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|true|none|none|
|parameters|[parameters](#schemaparameters)|false|none|none|

<h2 id="tocS_response_output">response_output</h2>
<!-- backwards compatibility -->
<a id="schemaresponse_output"></a>
<a id="schema_response_output"></a>
<a id="tocSresponse_output"></a>
<a id="tocsresponse_output"></a>

```json
{
  "name": "string",
  "shape": [
    0
  ],
  "datatype": "string",
  "parameters": {},
  "data": [
    {}
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|true|none|none|
|shape|[integer]|true|none|none|
|datatype|string|true|none|none|
|parameters|[parameters](#schemaparameters)|false|none|none|
|data|[tensor_data](#schematensor_data)|true|none|none|

<h2 id="tocS_inference_response">inference_response</h2>
<!-- backwards compatibility -->
<a id="schemainference_response"></a>
<a id="schema_inference_response"></a>
<a id="tocSinference_response"></a>
<a id="tocsinference_response"></a>

```json
{
  "model_name": "string",
  "model_version": "string",
  "id": "string",
  "parameters": {},
  "outputs": [
    {
      "name": "string",
      "shape": [
        0
      ],
      "datatype": "string",
      "parameters": {},
      "data": [
        {}
      ]
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|model_name|string|true|none|none|
|model_version|string|false|none|none|
|id|string|false|none|none|
|parameters|[parameters](#schemaparameters)|false|none|none|
|outputs|[[response_output](#schemaresponse_output)]|true|none|none|

<h2 id="tocS_inference_error_response">inference_error_response</h2>
<!-- backwards compatibility -->
<a id="schemainference_error_response"></a>
<a id="schema_inference_error_response"></a>
<a id="tocSinference_error_response"></a>
<a id="tocsinference_error_response"></a>

```json
{
  "error": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|error|string|false|none|none|
