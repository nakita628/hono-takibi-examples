<h1 id="refget-api">refget API v2.0.0</h1>

> Scroll down for code samples, example requests and responses. Select a language for code samples from the tabs above or the mobile navigation menu.

System for retrieving sequence and metadata concerning a reference sequence object by hash identifiers

Base URLs:

* <a href="https://raw.githubusercontent.com/refget/1">https://raw.githubusercontent.com/refget/1</a>

Email: <a href="mailto:security-notification@ga4gh.org">GA4GH Security Notifications</a> 
Web: <a href="https://www.ga4gh.org/">GA4GH Security Notifications</a> 

<h1 id="refget-api-metadata">Metadata</h1>

Services linked to retrieving metadata from an identifier

## Get reference metadata from a hash

<a id="opIdmetadata"></a>

> Code samples

```bash
curl http://localhost:8080/sequence/6681ac2f62509cfc220d78751b8dc524/metadata \
  -H 'Accept: application/json'
```

`GET /sequence/{id}/metadata`

Retrieve a metadata about a reference sequence using a hash identifier

<h3 id="get-reference-metadata-from-a-hash-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|The identifier to use. Should be a checksum hash|

> Example responses

> 200 Response

```json
{
  "metadata": {
    "id": "6681ac2f62509cfc220d78751b8dc524",
    "md5": "6681ac2f62509cfc220d78751b8dc524",
    "trunc512": "959cb1883fc1ca9ae1394ceb475a356ead1ecceff5824ae7",
    "ga4gh": "ga4gh:SQ.aKF498dAxcJAqme6QYQ7EZ07-fiw8Kw2",
    "length": 0,
    "aliases": [
      {
        "alias": "chr1",
        "naming_authority": "string"
      }
    ]
  }
}
```

<h3 id="get-reference-metadata-from-a-hash-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Successful retrieval of sequence metadata|[Metadata](#schemametadata)|
|404|Not Found|Sequence hash was not found|None|
|415|Unsupported Media Type|The requested data format is not supported by the endpoint|None|

<aside class="success">
This operation does not require authentication
</aside>

<h1 id="refget-api-sequence">Sequence</h1>

Services linked to fetching sequence from an identifier

## Get a sequence from a hash

<a id="opIdsequence"></a>

> Code samples

```bash
curl http://localhost:8080/sequence/6681ac2f62509cfc220d78751b8dc524
```

`GET /sequence/{id}`

Retrieve a reference sequence using a hash function


<h3 id="get-a-sequence-from-a-hash-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|id|path|string|true|The identifier to use. Should be a checksum hash identifier|
|start|query|integer(int32)|false|Request a subsequence of the data (0-based)|
|end|query|integer(int32)|false|Request a subsequence of the data by specifying the end|
|Range|header|string|false|Specify a substring as a single HTTP Range. One byte range is permitted, and is 0-based inclusive. For example, 'Range: bytes=0-9' corresponds to '?start=0&end=10'.|

<h3 id="get-a-sequence-from-a-hash-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Successful retrieval of sequence. Returned as a single string with no line breaks|Inline|
|206|Partial Content|Successful retrieval of subsequence as a single string with no line breaks|None|
|302|Found|Redirecting the client where the sequence can be retrieved|None|
|303|See Other|Redirecting the client where the sequence can be retrieved|None|
|307|Temporary Redirect|Redirecting the client where the sequence can be retrieved|None|
|400|Bad Request|Invalid input; normally due to range parameter usage|None|
|404|Not Found|Sequence was not found|None|
|415|Unsupported Media Type|The requested data format is not supported by the endpoint|None|
|416|Range Not Satisfiable|Invalid range request specified|None|
|501|Not Implemented|The specified request is not supported by the server|None|

<aside class="success">
This operation does not require authentication
</aside>

<h1 id="refget-api-other">Other</h1>

Additional services

## Retrieve a summary of features this API deployment supports

<a id="opIdserviceInfo"></a>

> Code samples

```bash
curl http://localhost:8080/sequence/service-info \
  -H 'Accept: application/json'
```

`GET /sequence/service-info`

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
  "location": {
    "type": "Feature",
    "geometry": {
      "type": "Point",
      "coordinates": [
        47.37,
        8.55
      ]
    },
    "properties": {
      "label": "Gainesville, United States of America",
      "city": "string",
      "country": "Korea, Republic of",
      "ISO3166alpha3": "KOR"
    }
  },
  "contactUrl": "mailto:support@example.com",
  "documentationUrl": "https://docs.myservice.example.com",
  "createdAt": "2019-06-04T12:58:19Z",
  "updatedAt": "2019-06-04T12:58:19Z",
  "environment": "test",
  "version": "1.0.0",
  "refget": {
    "circular_supported": true,
    "subsequence_limit": 0,
    "algorithms": [
      [
        "md5",
        "ga4gh"
      ]
    ],
    "identifier_types": [
      [
        "insdc",
        "refseq",
        "ensembl"
      ]
    ]
  }
}
```

<h3 id="retrieve-a-summary-of-features-this-api-deployment-supports-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Display of all known configurations for a service deployment|[RefgetServiceInfo](#schemarefgetserviceinfo)|
|415|Unsupported Media Type|The requested data format is not supported by the endpoint|None|

<aside class="success">
This operation does not require authentication
</aside>

# Schemas

<h2 id="tocS_Metadata">Metadata</h2>
<!-- backwards compatibility -->
<a id="schemametadata"></a>
<a id="schema_Metadata"></a>
<a id="tocSmetadata"></a>
<a id="tocsmetadata"></a>

```json
{
  "metadata": {
    "id": "6681ac2f62509cfc220d78751b8dc524",
    "md5": "6681ac2f62509cfc220d78751b8dc524",
    "trunc512": "959cb1883fc1ca9ae1394ceb475a356ead1ecceff5824ae7",
    "ga4gh": "ga4gh:SQ.aKF498dAxcJAqme6QYQ7EZ07-fiw8Kw2",
    "length": 0,
    "aliases": [
      {
        "alias": "chr1",
        "naming_authority": "string"
      }
    ]
  }
}
```

Holds information about a sequence checksum

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|metadata|object|false|none|none|

<h2 id="tocS_Alias">Alias</h2>
<!-- backwards compatibility -->
<a id="schemaalias"></a>
<a id="schema_Alias"></a>
<a id="tocSalias"></a>
<a id="tocsalias"></a>

```json
{
  "alias": "chr1",
  "naming_authority": "string"
}
```

Allows the assignment of an identifier or alias to a naming authority

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|alias|string|true|none|Free text alias for a given sequence|
|naming_authority|string|true|none|Name of the authority, which issued the given alias|

<h2 id="tocS_RefgetServiceInfo">RefgetServiceInfo</h2>
<!-- backwards compatibility -->
<a id="schemarefgetserviceinfo"></a>
<a id="schema_RefgetServiceInfo"></a>
<a id="tocSrefgetserviceinfo"></a>
<a id="tocsrefgetserviceinfo"></a>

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
  "location": {
    "type": "Feature",
    "geometry": {
      "type": "Point",
      "coordinates": [
        47.37,
        8.55
      ]
    },
    "properties": {
      "label": "Gainesville, United States of America",
      "city": "string",
      "country": "Korea, Republic of",
      "ISO3166alpha3": "KOR"
    }
  },
  "contactUrl": "mailto:support@example.com",
  "documentationUrl": "https://docs.myservice.example.com",
  "createdAt": "2019-06-04T12:58:19Z",
  "updatedAt": "2019-06-04T12:58:19Z",
  "environment": "test",
  "version": "1.0.0",
  "refget": {
    "circular_supported": true,
    "subsequence_limit": 0,
    "algorithms": [
      [
        "md5",
        "ga4gh"
      ]
    ],
    "identifier_types": [
      [
        "insdc",
        "refseq",
        "ensembl"
      ]
    ]
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|string|true|none|Unique ID of this service. Reverse domain name notation is recommended, though not required. The identifier should attempt to be globally unique so it can be used in downstream aggregator services e.g. Service Registry.|
|name|string|true|none|Name of this service. Should be human readable.|
|type|object|true|none|Type of a GA4GH service|
|description|string|false|none|Description of the service. Should be human readable and provide information about the service.|
|organization|object|true|none|Organization providing the service|
|location|object|false|none|Geographic location of the service, either representing the organization's head node or the location of the service, as an instance of a GeoJSON `feature`.<br><br> **Provenance**: [IETF GeoJSON specification](https://tools.ietf.org/html/rfc7946)|
|contactUrl|string(uri)|false|none|URL of the contact for the provider of this service, e.g. a link to a contact form (RFC 3986 format), or an email (RFC 2368 format).|
|documentationUrl|string(uri)|false|none|URL of the documentation of this service (RFC 3986 format). This should help someone learn how to use your service, including any specifics required to access data, e.g. authentication.|
|createdAt|string(date-time)|false|none|Timestamp describing when the service was first deployed and available (RFC 3339 format)|
|updatedAt|string(date-time)|false|none|Timestamp describing when the service was last updated (RFC 3339 format)|
|environment|string|false|none|Environment the service is running in. Use this to distinguish between production, development and testing/staging deployments. Suggested values are prod, test, dev, staging. However this is advised and not enforced.|
|version|string|true|none|Version of the service being described. Semantic versioning is recommended, but other identifiers, such as dates or commit hashes, are also allowed. The version should be changed whenever the service is updated.|
|refget|object|true|none|none|
