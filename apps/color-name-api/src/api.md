<h1 id="color-name-api">Color Name API v1.1.0</h1>

> Scroll down for code samples, example requests and responses. Select a language for code samples from the tabs above or the mobile navigation menu.

An API that provides names for colors based on their hex value.

Features:
- RESTful HTTP endpoints to search for colors by name or hex value
- Real-time color data via Socket.io for instant updates
- Optimized responses with gzip compression
- Multiple curated color name lists to choose from
- Custom referrer tracking via X-Referrer header

Base URLs:

* <a href="https://api.color.pizza/">https://api.color.pizza/</a> - Production server

Email: <a href="mailto:color-name-api@elastiq.click">meodai</a> 
Web: <a href="https://elastiq.ch/">meodai</a> 
License: <a href="https://github.com/meodai/color-name-api/blob/main/LICENSE">MIT</a>

<a href="https://api.color.pizza/v1/docs/">HTML documentation for this API</a>

<h1 id="color-name-api-default">Default</h1>

## Get API metadata and discovery information

<a id="opIdgetApiMetadata"></a>

> Code samples

```bash
curl https://api.color.pizza/ \
  -H 'Accept: application/json'
```

`GET /`

Returns metadata about the API including available endpoints, version information,
and links to documentation. This endpoint is useful for API discovery and provides
a quick overview of all available endpoints.


> Example responses

> 200 Response

```json
{
  "name": "Color Name API",
  "version": "v1",
  "description": "API for getting human-friendly names for hex colors",
  "endpoints": {
    "colors": "/v1/?values=ff0000,00ff00",
    "colorsByPath": "/v1/ff0000,00ff00",
    "names": "/v1/names/:query",
    "lists": "/v1/lists/",
    "swatch": "/v1/swatch/?color=ff0000&name=Red",
    "docs": "/v1/docs/",
    "health": "/health"
  },
  "documentation": "/openapi.yaml",
  "source": "https://github.com/meodai/color-name-api"
}
```

<h3 id="get-api-metadata-and-discovery-information-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK - Returns API metadata|Inline|

<h3 id="get-api-metadata-and-discovery-information-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|false|none|none|
|version|string|false|none|none|
|description|string|false|none|none|
|endpoints|object|false|none|none|
|» colors|string|false|none|none|
|» colorsByPath|string|false|none|none|
|» names|string|false|none|none|
|» lists|string|false|none|none|
|» swatch|string|false|none|none|
|» docs|string|false|none|none|
|» health|string|false|none|none|
|documentation|string|false|none|none|
|source|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Health check endpoint

<a id="opIdhealthCheck"></a>

> Code samples

```bash
curl https://api.color.pizza/health \
  -H 'Accept: application/json'
```

`GET /health`

Returns the health status of the API. This endpoint is useful for monitoring,
uptime checks, and load balancer health checks. Always returns a 200 status
when the API is operational.


> Example responses

> 200 Response

```json
{
  "status": "ok",
  "timestamp": "2025-12-08T10:30:00.000Z"
}
```

<h3 id="health-check-endpoint-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK - API is healthy and operational|Inline|

<h3 id="health-check-endpoint-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|status|string|false|none|none|
|timestamp|string(date-time)|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|status|ok|

<aside class="success">
This operation does not require authentication
</aside>

## Get API Documentation

<a id="opIdgetDocumentation"></a>

> Code samples

```bash
curl https://api.color.pizza/v1/docs/
```

`GET /v1/docs/`

Serves the static HTML documentation page for the API.

<h3 id="get-api-documentation-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK - Returns the HTML documentation page.|Inline|

<aside class="success">
This operation does not require authentication
</aside>

## Get color names for specific hex values

<a id="opIdgetColorNames"></a>

> Code samples

```bash
curl https://api.color.pizza/v1/ \
  -H 'Accept: application/json'
```

`GET /v1/`

Returns an array of colors from the specified list, with distance calculations 
to show how close each match is to the requested colors. When providing multiple 
values, the endpoint will find the closest match for each color.

If no colors are provided, returns all colors from the specified list.

When the server has socket.io enabled, this endpoint will also emit a 'colors' event
with the same response data to all connected socket clients.


<h3 id="get-color-names-for-specific-hex-values-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|list|query|[possibleLists](#schemapossiblelists)|false|The name of the color name list to use (case-sensitive)|
|values|query|string|false|A comma-separated list of hex values (e.g., `FF0000,00FF00` do not include the `#`)|
|noduplicates|query|boolean|false|When true, ensures each color gets a unique name even when colors are similar|
|goodnamesonly|query|boolean|false|When true, uses the 'bestOf' list automatically|
|description|query|boolean|false|When true, adds a `description` object with words describing each requested color.<br>Ignored when no `values` are given (full lists).<br>|
|X-Referrer|header|string|false|Custom header for explicit referrer tracking. When provided, this value is used instead of <br>standard referrer headers and is included in socket.io event data. Useful for attribution<br>and analytics, especially in environments where standard referrer headers might be stripped.<br>|

#### Enumerated Values

|Parameter|Value|
|---|---|
|list|default|
|list|bestOf|
|list|short|
|list|wikipedia|
|list|french|
|list|spanish|
|list|german|
|list|ridgway|
|list|risograph|
|list|basic|
|list|chineseTraditional|
|list|html|
|list|japaneseTraditional|
|list|leCorbusier|
|list|nbsIscc|
|list|ntc|
|list|osxcrayons|
|list|ral|
|list|sanzoWadaI|
|list|thesaurus|
|list|werner|
|list|windows|
|list|x11|
|list|xkcd|

> Example responses

> 200 Response

```json
{
  "paletteTitle": "Ruby Red",
  "colors": [
    {
      "name": "Red",
      "hex": "#FF0000",
      "rgb": {
        "r": 255,
        "g": 0,
        "b": 0
      },
      "hsl": {
        "h": 0,
        "s": 100,
        "l": 50
      },
      "lab": {
        "l": 53.24,
        "a": 80.09,
        "b": 67.2
      },
      "luminance": 0.2126,
      "luminanceWCAG": 0.2126,
      "bestContrast": "white",
      "tagline": "Stop sign, fire engine, Valentine heart: the boldest, most vivid red.",
      "distance": 0,
      "requestedHex": "#FF0000",
      "swatchImg": {
        "svgNamed": "/v1/swatch/?color=ff0000&name=Red",
        "svg": "/v1/swatch/?color=ff0000"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "error": {
    "status": 400,
    "message": "Invalid or missing list key: 'nonexistent'. Available keys are: default, bestOf, short, ..."
  }
}
```

> 422 Response

```json
{
  "error": {
    "status": 422,
    "message": "Too many colors requested in unique mode. Requested 1600 colors but only 1500 are available.",
    "availableCount": 1500,
    "totalCount": 1500,
    "requestedCount": 1600
  }
}
```

<h3 id="get-color-names-for-specific-hex-values-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|BAD REQUEST - Invalid list key, invalid hex value or too many colors requested|[error](#schemaerror)|
|422|Unprocessable Entity|UNPROCESSABLE ENTITY - Requested more unique colors than available|[error](#schemaerror)|

<h3 id="get-color-names-for-specific-hex-values-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|colors|[[color](#schemacolor)]|false|none|none|
|paletteTitle|string|false|none|A creatively generated name for the color palette when multiple colors are requested|

<aside class="success">
This operation does not require authentication
</aside>

## Search for colors by name

<a id="opIdsearchColorsByName"></a>

> Code samples

```bash
curl https://api.color.pizza/v1/names/ \
  -H 'Accept: application/json'
```

`GET /v1/names/`

Returns colors whose names contain the search string. The search is case-insensitive.
The search string must be at least 3 characters long.


<h3 id="search-for-colors-by-name-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|name|query|string|false|The search term to look for in color names (min 3 characters)|
|list|query|[possibleLists](#schemapossiblelists)|false|The name of the color name list to search in|

#### Enumerated Values

|Parameter|Value|
|---|---|
|list|default|
|list|bestOf|
|list|short|
|list|wikipedia|
|list|french|
|list|spanish|
|list|german|
|list|ridgway|
|list|risograph|
|list|basic|
|list|chineseTraditional|
|list|html|
|list|japaneseTraditional|
|list|leCorbusier|
|list|nbsIscc|
|list|ntc|
|list|osxcrayons|
|list|ral|
|list|sanzoWadaI|
|list|thesaurus|
|list|werner|
|list|windows|
|list|x11|
|list|xkcd|

> Example responses

> 200 Response

```json
{
  "colors": [
    {
      "name": "string",
      "hex": "string",
      "rgb": {
        "r": 0,
        "g": 0,
        "b": 0
      },
      "hsl": {
        "h": 0,
        "s": 0,
        "l": 0
      },
      "lab": {
        "l": 0,
        "a": -128,
        "b": -128
      },
      "luminance": 0,
      "luminanceWCAG": 0,
      "bestContrast": "black",
      "tagline": "Dark ocean depths where the siren songs are all minor keys.",
      "swatchImg": {
        "svgNamed": "http://example.com",
        "svg": "http://example.com"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "error": {
    "status": 400,
    "message": "the color name you are looking for must be at least 3 characters long."
  }
}
```

<h3 id="search-for-colors-by-name-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|BAD REQUEST - Search term shorter than 3 characters|[error](#schemaerror)|

<h3 id="search-for-colors-by-name-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|colors|[[colorBasic](#schemacolorbasic)]|false|none|Array of colors matching the search term|

<aside class="success">
This operation does not require authentication
</aside>

## Get available color name lists

<a id="opIdgetColorLists"></a>

> Code samples

```bash
curl https://api.color.pizza/v1/lists/ \
  -H 'Accept: application/json'
```

`GET /v1/lists/`

Returns a list of available color name lists with descriptions and URLs to
the color list endpoints. If a specific list key is provided via the 'list' query parameter,
only the description for that list will be returned.


<h3 id="get-available-color-name-lists-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|list|query|[possibleLists](#schemapossiblelists)|false|The name of a specific color name list to retrieve details for|

#### Enumerated Values

|Parameter|Value|
|---|---|
|list|default|
|list|bestOf|
|list|short|
|list|wikipedia|
|list|french|
|list|spanish|
|list|german|
|list|ridgway|
|list|risograph|
|list|basic|
|list|chineseTraditional|
|list|html|
|list|japaneseTraditional|
|list|leCorbusier|
|list|nbsIscc|
|list|ntc|
|list|osxcrayons|
|list|ral|
|list|sanzoWadaI|
|list|thesaurus|
|list|werner|
|list|windows|
|list|x11|
|list|xkcd|

> Example responses

> 200 Response

```json
{
  "availableColorNameLists": [
    "string"
  ],
  "listDescriptions": {
    "default": {
      "title": "string",
      "description": "string",
      "url": "string",
      "source": "string",
      "key": "string",
      "license": "string",
      "colorCount": 0
    },
    "bestOf": {
      "title": "string",
      "description": "string",
      "url": "string",
      "source": "string",
      "key": "string",
      "license": "string",
      "colorCount": 0
    }
  }
}
```

> 400 Response

```json
{
  "error": {
    "status": 400,
    "message": "Invalid or missing list key: 'nonexistent'. Available keys are: default, bestOf, short, ..."
  }
}
```

> 404 Response

```json
{
  "error": {
    "status": 404,
    "message": "Not Found"
  }
}
```

<h3 id="get-available-color-name-lists-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|BAD REQUEST|[error](#schemaerror)|
|404|Not Found|NOT FOUND|[error](#schemaerror)|

<h3 id="get-available-color-name-lists-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*oneOf*|object|false|none|none|
|availableColorNameLists|[string]|false|none|Array of all available list keys|
|listDescriptions|object|false|none|Object containing descriptions for each list|
|» default|[listDescription](#schemalistdescription)|false|none|none|
|» bestOf|[listDescription](#schemalistdescription)|false|none|none|
|*oneOf*|[listDescription](#schemalistdescription)|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Generate a color swatch for any color

<a id="opIdgetColorSwatch"></a>

> Code samples

```bash
curl 'https://api.color.pizza/v1/swatch/?color=string' \
  -H 'Accept: application/json'
```

`GET /v1/swatch/`

Generates an SVG swatch representation of a color. The swatch can include 
the color name if provided. The SVG is designed to be visually appealing 
and readable across different backgrounds.


<h3 id="generate-a-color-swatch-for-any-color-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|color|query|string|true|The hex value of the color to retrieve without '#'|
|name|query|string|false|The name of the color to display on the swatch|

> Example responses

> 400 Response

```json
{
  "error": {
    "status": 400,
    "message": "A valid 3 or 6 digit hex color parameter (without #) is required."
  }
}
```

<h3 id="generate-a-color-swatch-for-any-color-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|OK|Inline|
|400|Bad Request|BAD REQUEST|[error](#schemaerror)|

<aside class="success">
This operation does not require authentication
</aside>

# Schemas

<h2 id="tocS_listDescription">listDescription</h2>
<!-- backwards compatibility -->
<a id="schemalistdescription"></a>
<a id="schema_listDescription"></a>
<a id="tocSlistdescription"></a>
<a id="tocslistdescription"></a>

```json
{
  "title": "string",
  "description": "string",
  "url": "string",
  "source": "string",
  "key": "string",
  "license": "string",
  "colorCount": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|title|string|false|none|The title of the color name list|
|description|string|false|none|A description of the color name list|
|url|string|false|none|API endpoint to get the colors of the list|
|source|string|false|none|URL to the source of the color name list|
|key|string|false|none|Reference key of the color name list in the API|
|license|string|false|none|License of the given color name list|
|colorCount|integer|false|none|Amount of colors in the list|

<h2 id="tocS_colorBasic">colorBasic</h2>
<!-- backwards compatibility -->
<a id="schemacolorbasic"></a>
<a id="schema_colorBasic"></a>
<a id="tocScolorbasic"></a>
<a id="tocscolorbasic"></a>

```json
{
  "name": "string",
  "hex": "string",
  "rgb": {
    "r": 0,
    "g": 0,
    "b": 0
  },
  "hsl": {
    "h": 0,
    "s": 0,
    "l": 0
  },
  "lab": {
    "l": 0,
    "a": -128,
    "b": -128
  },
  "luminance": 0,
  "luminanceWCAG": 0,
  "bestContrast": "black",
  "tagline": "Dark ocean depths where the siren songs are all minor keys.",
  "swatchImg": {
    "svgNamed": "http://example.com",
    "svg": "http://example.com"
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|true|none|Name of the closest color relative to the hex value provided|
|hex|string|true|none|Hex value of the color (can differ from the requested hex value)|
|rgb|object|true|none|RGB values|
|hsl|object|true|none|HSL values. Saturation and lightness are percentages on a 0-100 scale (e.g., 50% as `50`).|
|lab|object|true|none|LAB values|
|luminance|number|true|none|Luminance value|
|luminanceWCAG|number|true|none|Luminance value according to WCAG|
|bestContrast|string|false|none|The best contrasting color ('black' or 'white') for text on this color|
|tagline|string|false|none|A one-line description of the color name. Only on colors from the `default`, `bestOf`<br>and `short` lists, and only for names that have one. The same taglines are shown on names.color.pizza.<br>|
|swatchImg|object|true|none|SVG representation of the color|

#### Enumerated Values

|Property|Value|
|---|---|
|bestContrast|black|
|bestContrast|white|

<h2 id="tocS_colorExtension">colorExtension</h2>
<!-- backwards compatibility -->
<a id="schemacolorextension"></a>
<a id="schema_colorExtension"></a>
<a id="tocScolorextension"></a>
<a id="tocscolorextension"></a>

```json
{
  "requestedHex": "string",
  "distance": 0,
  "description": {
    "nouns": [
      "blue",
      "navy"
    ],
    "adjectives": [
      "deep",
      "rich",
      "dark",
      "dim",
      "somber"
    ],
    "meanings": [
      "trust",
      "responsibility",
      "honesty"
    ],
    "effects": [
      "calm",
      "reassure",
      "signal authority"
    ],
    "usage": [
      "security",
      "finance",
      "technology"
    ],
    "temperature": {
      "value": 10000,
      "descriptive": [
        "very cool"
      ]
    }
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|requestedHex|string|true|none|The hex value that was requested by the user|
|distance|number|true|none|The distance between the requested hex value and the closest color (0 = exact match)|
|description|[colorDescription](#schemacolordescription)|false|none|Words describing the requested color (`requestedHex`, not the matched name), from<br>[color-description](https://github.com/words/color-description). Only added when<br>`description=true`. The dataset is English, and its meanings, effects and usage<br>are subjective and written from a western perspective.<br>|

<h2 id="tocS_colorDescription">colorDescription</h2>
<!-- backwards compatibility -->
<a id="schemacolordescription"></a>
<a id="schema_colorDescription"></a>
<a id="tocScolordescription"></a>
<a id="tocscolordescription"></a>

```json
{
  "nouns": [
    "blue",
    "navy"
  ],
  "adjectives": [
    "deep",
    "rich",
    "dark",
    "dim",
    "somber"
  ],
  "meanings": [
    "trust",
    "responsibility",
    "honesty"
  ],
  "effects": [
    "calm",
    "reassure",
    "signal authority"
  ],
  "usage": [
    "security",
    "finance",
    "technology"
  ],
  "temperature": {
    "value": 10000,
    "descriptive": [
      "very cool"
    ]
  }
}
```

Words describing the requested color (`requestedHex`, not the matched name), from
[color-description](https://github.com/words/color-description). Only added when
`description=true`. The dataset is English, and its meanings, effects and usage
are subjective and written from a western perspective.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|nouns|[string]|true|none|Color names, best fit first|
|adjectives|[string]|true|none|Adjectives, the best fit first; the rest are not ranked|
|meanings|[string]|true|none|Symbolic associations|
|effects|[string]|true|none|Perceptual or behavioral effects|
|usage|[string]|true|none|Contexts, industries and themes the color fits|
|temperature|object|true|none|The closest correlated color temperature|

<h2 id="tocS_color">color</h2>
<!-- backwards compatibility -->
<a id="schemacolor"></a>
<a id="schema_color"></a>
<a id="tocScolor"></a>
<a id="tocscolor"></a>

```json
{
  "name": "string",
  "hex": "string",
  "rgb": {
    "r": 0,
    "g": 0,
    "b": 0
  },
  "hsl": {
    "h": 0,
    "s": 0,
    "l": 0
  },
  "lab": {
    "l": 0,
    "a": -128,
    "b": -128
  },
  "luminance": 0,
  "luminanceWCAG": 0,
  "bestContrast": "black",
  "tagline": "Dark ocean depths where the siren songs are all minor keys.",
  "swatchImg": {
    "svgNamed": "http://example.com",
    "svg": "http://example.com"
  },
  "requestedHex": "string",
  "distance": 0,
  "description": {
    "nouns": [
      "blue",
      "navy"
    ],
    "adjectives": [
      "deep",
      "rich",
      "dark",
      "dim",
      "somber"
    ],
    "meanings": [
      "trust",
      "responsibility",
      "honesty"
    ],
    "effects": [
      "calm",
      "reassure",
      "signal authority"
    ],
    "usage": [
      "security",
      "finance",
      "technology"
    ],
    "temperature": {
      "value": 10000,
      "descriptive": [
        "very cool"
      ]
    }
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|true|none|Name of the closest color relative to the hex value provided|
|hex|string|true|none|Hex value of the color (can differ from the requested hex value)|
|rgb|object|true|none|RGB values|
|hsl|object|true|none|HSL values. Saturation and lightness are percentages on a 0-100 scale (e.g., 50% as `50`).|
|lab|object|true|none|LAB values|
|luminance|number|true|none|Luminance value|
|luminanceWCAG|number|true|none|Luminance value according to WCAG|
|bestContrast|string|false|none|The best contrasting color ('black' or 'white') for text on this color|
|tagline|string|false|none|A one-line description of the color name. Only on colors from the `default`, `bestOf`<br>and `short` lists, and only for names that have one. The same taglines are shown on names.color.pizza.<br>|
|swatchImg|object|true|none|SVG representation of the color|
|requestedHex|string|true|none|The hex value that was requested by the user|
|distance|number|true|none|The distance between the requested hex value and the closest color (0 = exact match)|
|description|[colorDescription](#schemacolordescription)|false|none|Words describing the requested color (`requestedHex`, not the matched name), from<br>[color-description](https://github.com/words/color-description). Only added when<br>`description=true`. The dataset is English, and its meanings, effects and usage<br>are subjective and written from a western perspective.<br>|

#### Enumerated Values

|Property|Value|
|---|---|
|bestContrast|black|
|bestContrast|white|

<h2 id="tocS_possibleLists">possibleLists</h2>
<!-- backwards compatibility -->
<a id="schemapossiblelists"></a>
<a id="schema_possibleLists"></a>
<a id="tocSpossiblelists"></a>
<a id="tocspossiblelists"></a>

```json
"default"
```

Predefined color lists. Names are case-sensitive.

<h2 id="tocS_socketColorResponse">socketColorResponse</h2>
<!-- backwards compatibility -->
<a id="schemasocketcolorresponse"></a>
<a id="schema_socketColorResponse"></a>
<a id="tocSsocketcolorresponse"></a>
<a id="tocssocketcolorresponse"></a>

```json
{
  "paletteTitle": "string",
  "list": "default",
  "colors": [
    {
      "name": "string",
      "hex": "string",
      "rgb": {
        "r": 0,
        "g": 0,
        "b": 0
      },
      "hsl": {
        "h": 0,
        "s": 0,
        "l": 0
      },
      "lab": {
        "l": 0,
        "a": -128,
        "b": -128
      },
      "luminance": 0,
      "luminanceWCAG": 0,
      "bestContrast": "black",
      "tagline": "Dark ocean depths where the siren songs are all minor keys.",
      "swatchImg": {
        "svgNamed": "http://example.com",
        "svg": "http://example.com"
      }
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|paletteTitle|string|false|none|none|
|list|[possibleLists](#schemapossiblelists)|false|none|Predefined color lists. Names are case-sensitive.|
|colors|[[colorBasic](#schemacolorbasic)]|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|list|default|
|list|bestOf|
|list|short|
|list|wikipedia|
|list|french|
|list|spanish|
|list|german|
|list|ridgway|
|list|risograph|
|list|basic|
|list|chineseTraditional|
|list|html|
|list|japaneseTraditional|
|list|leCorbusier|
|list|nbsIscc|
|list|ntc|
|list|osxcrayons|
|list|ral|
|list|sanzoWadaI|
|list|thesaurus|
|list|werner|
|list|windows|
|list|x11|
|list|xkcd|

<h2 id="tocS_error">error</h2>
<!-- backwards compatibility -->
<a id="schemaerror"></a>
<a id="schema_error"></a>
<a id="tocSerror"></a>
<a id="tocserror"></a>

```json
{
  "error": {
    "status": 404,
    "message": "Not Found"
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|error|object|false|none|none|
