<h1 id="ogc-api---environmental-data-retrieval-standard">OGC API - Environmental Data Retrieval Standard v1.2.0</h1>

> Scroll down for code samples, example requests and responses. Select a language for code samples from the tabs above or the mobile navigation menu.

Example of OGC API - Environmental Data Retrieval Standard OpenAPI document

Base URLs:

* <a href="https://example.org/edr">https://example.org/edr</a> - Example OGC API - Environmental Data Retrieval server

License: <a href="https://www.ogc.org/legal">OGC License</a>

<h1 id="ogc-api---environmental-data-retrieval-standard-capabilities">Capabilities</h1>

Essential characteristics of the information available from the API.

## landing page of this API

<a id="opIdgetLandingPage"></a>

> Code samples

```bash
curl https://example.org/edr/ \
  -H 'Accept: application/json'
```

`GET /`

The landing page provides links to the API definition, the Conformance statements and the metadata about the feature data in this dataset.

<h3 id="landing-page-of-this-api-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|f|query|string|false|format to return the data response in|

> Example responses

> 200 Response

```json
{
  "title": "Meteorological data server",
  "description": "Access to Meteorological data via a Web API that conforms to the OGC API Environmental Data Retrieval specification.",
  "links": {
    "href": "https://example.org/edr/collections",
    "hreflang": "en",
    "rel": "data",
    "type": "application/json",
    "title": ""
  },
  "keywords": "Temperature",
  "provider": {
    "name": "string",
    "url": "string"
  },
  "contact": {
    "email": "string",
    "phone": "string",
    "fax": "string",
    "hours": "string",
    "instructions": "string",
    "address": "string",
    "postalCode": "string",
    "city": "string",
    "stateorprovince": "string",
    "country": "string"
  }
}
```

<h3 id="landing-page-of-this-api-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|links to the API capabilities|Inline|

<h3 id="landing-page-of-this-api-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|title|string|false|none|none|
|description|string|false|none|none|
|links|[object]|true|none|none|
|» href|string|true|none|none|
|» rel|string|true|none|none|
|» type|string|false|none|none|
|» hreflang|string|false|none|none|
|» title|string|false|none|none|
|» length|integer|false|none|none|
|» templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|keywords|[string]|false|none|none|
|provider|object|false|none|none|
|» name|string|false|none|Name of organization providing the service|
|» url|string|false|none|Link to service providers website|
|contact|object|false|none|none|
|» email|string|false|none|Email address of service provider|
|» phone|string|false|none|Phone number of service provider|
|» fax|string|false|none|Fax number of service provider|
|» hours|string|false|none|none|
|» instructions|string|false|none|none|
|» address|string|false|none|none|
|» postalCode|string|false|none|none|
|» city|string|false|none|none|
|» stateorprovince|string|false|none|none|
|» country|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Information about standards that this API conforms to

<a id="opIdgetRequirementsClasses"></a>

> Code samples

```bash
curl https://example.org/edr/conformance \
  -H 'Accept: application/json'
```

`GET /conformance`

List all requirements classes specified in a standard that the server conforms to

<h3 id="information-about-standards-that-this-api-conforms-to-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|f|query|string|false|format to return the data response in|

> Example responses

> 200 Response

```json
{
  "conformsTo": [
    "string"
  ]
}
```

<h3 id="information-about-standards-that-this-api-conforms-to-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|URIs of all requirements classes supported by the server|Inline|

<h3 id="information-about-standards-that-this-api-conforms-to-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|conformsTo|[string]|true|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## List the avialable collections from the service

<a id="opIdlistCollections"></a>

> Code samples

```bash
curl https://example.org/edr/collections \
  -H 'Accept: application/json'
```

`GET /collections`

<h3 id="list-the-avialable-collections-from-the-service-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|bbox|query|[number]|false|Only features that have a geometry that intersects the bounding box are selected.<br>The bounding box is provided as four or six numbers, depending on whether the<br>coordinate reference system includes a vertical axis (height or depth):<br>* Lower left corner, coordinate axis 1<br>* Lower left corner, coordinate axis 2<br>* Minimum value, coordinate axis 3 (optional)<br>* Upper right corner, coordinate axis 1<br>* Upper right corner, coordinate axis 2<br>* Maximum value, coordinate axis 3 (optional)<br>The coordinate reference system of the values is WGS 84 longitude/latitude<br>(https://www.opengis.net/def/crs/OGC/1.3/CRS84) unless a different coordinate<br>reference system is specified in the parameter `bbox-crs`.<br>For WGS 84 longitude/latitude the values are in most cases the sequence of<br>minimum longitude, minimum latitude, maximum longitude and maximum latitude.<br>However, in cases where the box spans the antimeridian the first value<br>(west-most box edge) is larger than the third value (east-most box edge).<br>If the vertical axis is included, the third and the sixth number are the<br>bottom and the top of the 3-dimensional bounding box.<br>If a feature has multiple spatial geometry properties, it is the decision of the<br>server whether only a single spatial geometry property is used to determine<br>the extent or all relevant geometries.|
|datetime|query|string|false|Either a date-time or an interval, open or closed. Date and time expressions adhere to RFC 3339. Open intervals are expressed using double-dots.<br>Examples:<br>* A date-time: "2018-02-12T23:20:50Z" * A closed interval: "2018-02-12T00:00:00Z/2018-03-18T12:31:12Z" * Open intervals: "2018-02-12T00:00:00Z/.." or "../2018-03-18T12:31:12Z"<br>Only features that have a temporal property that intersects the value of `datetime` are selected.<br>If a feature has multiple temporal properties, it is the decision of the server whether only a single temporal property is used to determine the extent or all relevant temporal properties.|
|f|query|string|false|format to return the data response in|

> Example responses

> 200 Response

```json
{
  "links": {
    "href": "https://example.org/edr/collections",
    "hreflang": "en",
    "rel": "self",
    "type": "application/yaml"
  },
  "collections": [
    {
      "links": {
        "href": "https://example.org/service/description.html",
        "hreflang": "en",
        "rel": "service-doc",
        "type": "text/html",
        "title": ""
      },
      "id": "Metar data",
      "title": "Metar observations",
      "description": "Last 24 hours Metar observations",
      "keywords": [
        "string"
      ],
      "extent": {
        "spatial": {
          "bbox": [
            [
              -180,
              -90,
              180,
              90
            ]
          ],
          "values": {
            "x": [
              "string"
            ],
            "y": [
              "string"
            ]
          },
          "crs": "GEOGCS[\"WGS 84\",DATUM[\"WGS_1984\",SPHEROID[\"WGS 84\",6378137,298.257223563,AUTHORITY[\"EPSG\",\"7030\"]],AUTHORITY[\"EPSG\",\"6326\"]],PRIMEM[\"Greenwich\",0,AUTHORITY[\"EPSG\",\"8901\"]],UNIT[\"degree\",0.01745329251994328,AUTHORITY[\"EPSG\",\"9122\"]],AUTHORITY[\"EPSG\",\"4326\"]]",
          "name": "string"
        },
        "temporal": {
          "interval": [
            [
              "2020-11-12T12:15Z",
              "2020-11-12T12:15Z"
            ]
          ],
          "values": [
            [
              "R12/2022-01-14T09:00Z/PT1H",
              "R4/2022-01-14T21:00Z/PT3H",
              "R4/2022-01-15T09:00Z/PT6H"
            ]
          ],
          "trs": "TIMECRS[\"DateTime\",TDATUM[\"Gregorian Calendar\"],CS[TemporalDateTime,1],AXIS[\"Time (T)\",future]]",
          "name": "string"
        },
        "vertical": {
          "interval": [
            [
              [
                "2",
                "100"
              ]
            ]
          ],
          "values": [
            [
              "R20/1000/-50"
            ]
          ],
          "vrs": "VERTCS[\"WGS_1984\",DATUM[\"D_WGS_1984\",SPHEROID[\"WGS_1984\",6378137.0,298.257223563]],PARAMETER[\"Vertical_Shift\",0.0],PARAMETER[\"Direction\",1.0],UNIT[\"Meter\",1.0]],AXIS[\"Up\",UP]",
          "name": "string"
        },
        "custom": [
          {
            "id": "members",
            "interval": [
              [
                [
                  "0",
                  "50"
                ]
              ]
            ],
            "values": [
              [
                "R20/0/5"
              ]
            ],
            "reference": "https://en.wikipedia.org/wiki/Percentile"
          }
        ]
      },
      "data_queries": {
        "position": {
          "link": {
            "href": "https://example.com/collections/monitoringsites/position",
            "rel": "alternate",
            "type": "application/geo+json",
            "hreflang": "en",
            "title": "Monitoring site name",
            "length": 0,
            "templated": true,
            "variables": {
              "title": "Position query",
              "description": "Query to return data for a defined well known text point",
              "output_formats": "CoverageJSON",
              "default_output_format": "string",
              "crs_details": [
                {
                  "crs": "native",
                  "wkt": "GEOGCS[\"WGS 84\",DATUM[\"WGS_1984\",SPHEROID[\"WGS 84\",6378137,298.257223563,AUTHORITY[\"EPSG\",\"7030\"]],AUTHORITY[\"EPSG\",\"6326\"]],PRIMEM[\"Greenwich\",0,AUTHORITY[\"EPSG\",\"8901\"]],UNIT[\"degree\",0.01745329251994328,AUTHORITY[\"EPSG\",\"9122\"]],AUTHORITY[\"EPSG\",\"4326\"]]"
                }
              ],
              "query_type": "position"
            }
          }
        },
        "radius": {
          "link": {
            "href": "https://example.com/collections/monitoringsites/radius",
            "rel": "alternate",
            "type": "application/geo+json",
            "hreflang": "en",
            "title": "Monitoring site name",
            "length": 0,
            "templated": true,
            "variables": {
              "title": "Position query",
              "description": "Query to return data for a defined well known text point",
              "output_formats": "CoverageJSON",
              "default_output_format": "string",
              "crs_details": [
                {
                  "crs": "native",
                  "wkt": "GEOGCS[\"WGS 84\",DATUM[\"WGS_1984\",SPHEROID[\"WGS 84\",6378137,298.257223563,AUTHORITY[\"EPSG\",\"7030\"]],AUTHORITY[\"EPSG\",\"6326\"]],PRIMEM[\"Greenwich\",0,AUTHORITY[\"EPSG\",\"8901\"]],UNIT[\"degree\",0.01745329251994328,AUTHORITY[\"EPSG\",\"9122\"]],AUTHORITY[\"EPSG\",\"4326\"]]"
                }
              ],
              "query_type": "radius",
              "within_units": "km"
            }
          }
        },
        "area": {
          "link": {
            "href": "https://example.com/collections/monitoringsites/area",
            "rel": "alternate",
            "type": "application/geo+json",
            "hreflang": "en",
            "title": "Monitoring site name",
            "length": 0,
            "templated": true,
            "variables": {
              "title": "Position query",
              "description": "Query to return data for a defined well known text point",
              "output_formats": "CoverageJSON",
              "default_output_format": "string",
              "crs_details": [
                {
                  "crs": "native",
                  "wkt": "GEOGCS[\"WGS 84\",DATUM[\"WGS_1984\",SPHEROID[\"WGS 84\",6378137,298.257223563,AUTHORITY[\"EPSG\",\"7030\"]],AUTHORITY[\"EPSG\",\"6326\"]],PRIMEM[\"Greenwich\",0,AUTHORITY[\"EPSG\",\"8901\"]],UNIT[\"degree\",0.01745329251994328,AUTHORITY[\"EPSG\",\"9122\"]],AUTHORITY[\"EPSG\",\"4326\"]]"
                }
              ],
              "query_type": "area"
            }
          }
        },
        "cube": {
          "link": {
            "href": "https://example.com/collections/monitoringsites/cube",
            "rel": "alternate",
            "type": "application/geo+json",
            "hreflang": "en",
            "title": "Monitoring site name",
            "length": 0,
            "templated": true,
            "variables": {
              "title": "Position query",
              "description": "Query to return data for a defined well known text point",
              "output_formats": "CoverageJSON",
              "default_output_format": "string",
              "crs_details": [
                {
                  "crs": "native",
                  "wkt": "GEOGCS[\"WGS 84\",DATUM[\"WGS_1984\",SPHEROID[\"WGS 84\",6378137,298.257223563,AUTHORITY[\"EPSG\",\"7030\"]],AUTHORITY[\"EPSG\",\"6326\"]],PRIMEM[\"Greenwich\",0,AUTHORITY[\"EPSG\",\"8901\"]],UNIT[\"degree\",0.01745329251994328,AUTHORITY[\"EPSG\",\"9122\"]],AUTHORITY[\"EPSG\",\"4326\"]]"
                }
              ],
              "query_type": "cube",
              "height_units": "m"
            }
          }
        },
        "trajectory": {
          "link": {
            "href": "https://example.com/collections/monitoringsites/trajectory",
            "rel": "alternate",
            "type": "application/geo+json",
            "hreflang": "en",
            "title": "Monitoring site name",
            "length": 0,
            "templated": true,
            "variables": {
              "title": "Position query",
              "description": "Query to return data for a defined well known text point",
              "output_formats": "CoverageJSON",
              "default_output_format": "string",
              "crs_details": [
                {
                  "crs": "native",
                  "wkt": "GEOGCS[\"WGS 84\",DATUM[\"WGS_1984\",SPHEROID[\"WGS 84\",6378137,298.257223563,AUTHORITY[\"EPSG\",\"7030\"]],AUTHORITY[\"EPSG\",\"6326\"]],PRIMEM[\"Greenwich\",0,AUTHORITY[\"EPSG\",\"8901\"]],UNIT[\"degree\",0.01745329251994328,AUTHORITY[\"EPSG\",\"9122\"]],AUTHORITY[\"EPSG\",\"4326\"]]"
                }
              ],
              "query_type": "trajectory"
            }
          }
        },
        "corridor": {
          "link": {
            "href": "https://example.com/collections/monitoringsites/corridor",
            "rel": "alternate",
            "type": "application/geo+json",
            "hreflang": "en",
            "title": "Monitoring site name",
            "length": 0,
            "templated": true,
            "variables": {
              "title": "Position query",
              "description": "Query to return data for a defined well known text point",
              "output_formats": "CoverageJSON",
              "default_output_format": "string",
              "crs_details": [
                {
                  "crs": "native",
                  "wkt": "GEOGCS[\"WGS 84\",DATUM[\"WGS_1984\",SPHEROID[\"WGS 84\",6378137,298.257223563,AUTHORITY[\"EPSG\",\"7030\"]],AUTHORITY[\"EPSG\",\"6326\"]],PRIMEM[\"Greenwich\",0,AUTHORITY[\"EPSG\",\"8901\"]],UNIT[\"degree\",0.01745329251994328,AUTHORITY[\"EPSG\",\"9122\"]],AUTHORITY[\"EPSG\",\"4326\"]]"
                }
              ],
              "query_type": "corridor",
              "width_units": "km",
              "height_units": "hPa"
            }
          }
        },
        "locations": {
          "link": {
            "href": "https://example.com/collections/monitoringsites/locations",
            "rel": "alternate",
            "type": "application/geo+json",
            "hreflang": "en",
            "title": "Monitoring site name",
            "length": 0,
            "templated": true,
            "variables": {
              "title": "Position query",
              "description": "Query to return data for a defined well known text point",
              "output_formats": "CoverageJSON",
              "default_output_format": "string",
              "crs_details": [
                {
                  "crs": "native",
                  "wkt": "GEOGCS[\"WGS 84\",DATUM[\"WGS_1984\",SPHEROID[\"WGS 84\",6378137,298.257223563,AUTHORITY[\"EPSG\",\"7030\"]],AUTHORITY[\"EPSG\",\"6326\"]],PRIMEM[\"Greenwich\",0,AUTHORITY[\"EPSG\",\"8901\"]],UNIT[\"degree\",0.01745329251994328,AUTHORITY[\"EPSG\",\"9122\"]],AUTHORITY[\"EPSG\",\"4326\"]]"
                }
              ],
              "query_type": "locations"
            }
          }
        },
        "items": {
          "link": {
            "href": "https://example.com/collections/monitoringsites/items",
            "rel": "alternate",
            "type": "application/geo+json",
            "hreflang": "en",
            "title": "Monitoring site name",
            "length": 0,
            "templated": true,
            "variables": {
              "title": "Items query",
              "description": "Query to return data for a defined well known text point",
              "query_type": "items"
            }
          }
        },
        "instances": {
          "link": {
            "href": "https://example.com/collections/monitoringsites/instances",
            "rel": "alternate",
            "type": "application/geo+json",
            "hreflang": "en",
            "title": "Monitoring site name",
            "length": 0,
            "templated": true,
            "variables": {
              "title": "Instances query",
              "description": "Instances of collection each representing different versions",
              "query_type": "instances"
            }
          }
        }
      },
      "crs": [
        "string"
      ],
      "output_formats": "CoverageJSON",
      "parameter_names": {
        "property1": [
          {
            "type": "Parameter",
            "id": "sea_ice",
            "description": "Sea Ice concentration (ice=1;no ice=0)",
            "unit": {
              "label": "Ratio",
              "symbol": {
                "value": "1",
                "type": "https://www.opengis.net/def/uom/UCUM/"
              }
            },
            "observedProperty": {
              "id": "https://vocab.nerc.ac.uk/standard_name/sea_ice_area_fraction/",
              "label": "Sea Ice Concentration"
            }
          }
        ],
        "property2": [
          {
            "type": "Parameter",
            "id": "sea_ice",
            "description": "Sea Ice concentration (ice=1;no ice=0)",
            "unit": {
              "label": "Ratio",
              "symbol": {
                "value": "1",
                "type": "https://www.opengis.net/def/uom/UCUM/"
              }
            },
            "observedProperty": {
              "id": "https://vocab.nerc.ac.uk/standard_name/sea_ice_area_fraction/",
              "label": "Sea Ice Concentration"
            }
          }
        ]
      }
    }
  ]
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="list-the-avialable-collections-from-the-service-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Metadata about the Environmental data collections shared by this API|Inline|
|default|Default|An error occured.|Inline|

<h3 id="list-the-avialable-collections-from-the-service-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|links|[object]|true|none|none|
|» href|string|true|none|none|
|» rel|string|true|none|none|
|» type|string|false|none|none|
|» hreflang|string|false|none|none|
|» title|string|false|none|none|
|» length|integer|false|none|none|
|» templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|collections|[object]|true|none|none|
|» links|[object]|true|none|none|
|» » href|string|true|none|none|
|» » rel|string|true|none|none|
|» » type|string|false|none|none|
|» » hreflang|string|false|none|none|
|» » title|string|false|none|none|
|» » length|integer|false|none|none|
|» » templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|» id|string|true|none|id of the collection|
|» title|string|false|none|title of the collection|
|» description|string|false|none|description of the collection|
|» keywords|[string]|false|none|List of keywords which help to describe the collection|
|» extent|object|true|none|The extent of the information in the collection. In the Core only spatial and temporal<br>extents are specified. Extensions may add additional members to represent other<br>extents, for example, thermal or pressure ranges.|
|» » spatial|object|false|none|The spatial extent of the information in the collection.|
|» » » bbox|[[number]]|true|none|One or more bounding boxes that describe the spatial extent of the dataset.<br>In the Core only a single bounding box is supported. Extensions may support<br>additional areas. If multiple areas are provided, the union of the bounding<br>boxes describes the spatial extent.|
|» » » » *oneOf*|[number]|false|none|none|
|*anonymous*|[number]|false|none|none|
|» » » » *oneOf*|[number]|false|none|none|
|*anonymous*|[number]|false|none|none|
|» » » values|object|false|none|Provides information about the spatial resolution available in the collection<br>for the x and y coordinates  <br>as number of repetitions / minimum value / interval (e.g. "R720/0/0.5") <br>or a list of the values (e.g. 0, 0.5, 1.0, 1.5 ... 715, 720)|
|» » » » x|[string]|true|none|x coordinates as number of repetitions / minimum value / interval <br>(e.g. "R720/0/0.5") or a list of the values <br>(e.g. 0, 0.5, 1.0, 1.5 ... 715, 720)|
|» » » » y|[string]|true|none|y coordinates as number of repetitions / minimum value / interval <br>(e.g. "R361/90/-0.5") or a list of the values <br>(e.g. 90, 89.5, 89, 88.5 ... -89.5,-90)|
|» » » crs|string|true|none|Coordinate reference system of the coordinates in the spatial extent<br>(property `bbox`). The default reference system is WGS 84 longitude/latitude.<br>In the Core this is the only supported coordinate reference system.<br>Extensions may support additional coordinate reference systems |
|» » » name|string|false|none|Name of the vertical coordinate reference system|
|» » temporal|object|false|none|The temporal extent of the information in the collection.|
|» » » interval|[[string \| null]]|true|none|RFC3339 compliant Date and Time|
|» » » values|[string \| null]|false|none|Provides information about the time intervals available in the collection <br>as ISO8601 compliant dates, either as a time range specified <br>as start time / end time  (e.g. 2017-11-14T09:00Z/2017-11-14T21:00Z)  or<br>as number of repetitions / start time / interval (e.g. R4/2017-11-14T21:00Z/PT3H) <br>or a list of time values (e.g.<br>2017-11-14T09:00Z,2017-11-14T12:00Z,2017-11-14T15:00Z,2017-11-14T18:00Z,2017-11-14T21:00Z)|
|» » » trs|string|true|none|Coordinate reference system of the coordinates in the temporal extent<br>(property `interval`). The default reference system is the Gregorian calendar.<br>In the Core this is the only supported temporal coordinate reference system.<br>Extensions may support additional temporal coordinate reference systems |
|» » » name|string|false|none|Name of the temporal coordinate reference system|
|» » vertical|object|false|none|The vertical extent of the information in the collection.|
|» » » interval|[[string \| null]]|true|none|If multiple intervals are provided, the union of the intervals describes the vertical extent.|
|» » » values|[string \| null]|false|none|Vertical level intervals that data in the collection is available at <br>these can be defined as follows:<br>min level / max level (e.g. "2/100") or <br>as number of repetitions / start level / interval (e.g."R5/100/50") <br>or a list of vertical levels (e.g. "2",10,"80","100"}<br>The value `null` is supported and indicates an open vertical interval.|
|» » » vrs|string|true|none|Coordinate reference system of the coordinates in the vertical extent<br>(property `interval`). |
|» » » name|string|false|none|Name of the vertical coordinate reference system|
|» » custom|[object]|false|none|The custom extents available in the collection.|
|» » » id|string|true|none|The name of the custom dimension.|
|» » » interval|[[string \| null]]|true|none|If multiple intervals are provided, the union of the intervals describes the custom extent.|
|» » » values|[string \| null]|false|none|values that  data in the collection is available at <br>these can be defined as follows:<br>min level / max level (e.g. "2/100") or <br>as number of repetitions / start level / interval (e.g."R5/100/50") <br>or a list of custom dimension values (e.g. "25",50,"75"}<br>The value `null` is supported and indicates an open custom interval.|
|» » » reference|string|true|none|URI to a definition or description of the custom dimension|
|» data_queries|object|true|none|Detailed information relevant to individual query types|
|» » position|object|false|none|none|
|» » » link|object|false|none|none|
|» » » » href|string|true|none|none|
|» » » » rel|string|true|none|none|
|» » » » type|string|false|none|none|
|» » » » hreflang|string|false|none|none|
|» » » » title|string|false|none|none|
|» » » » length|integer|false|none|none|
|» » » » templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|» » » » href|string|true|none|none|
|» » » » variables|object|false|none|none|
|» » » » » title|string|true|none|title of the query|
|» » » » » description|string|true|none|description of the query|
|» » » » » output_formats|[string]|true|none|list of output formats supported by the Position query|
|» » » » » default_output_format|string|true|none|default output format for the Position query|
|» » » » » crs_details|[object]|true|none|List of key/value definitions for the CRS's supported by the Position query.  The key is the query parameter and the value is the Well Known Text description|
|» » » » » » crs|string|true|none|name of the coordinate reference system, used as the value in the crs query parameter to define the required output CRS|
|» » » » » » wkt|string|true|none|Well Known text description of the coordinate reference system|
|» » » » » query_type|string|true|none|Type of EDR query|
|» » radius|object|false|none|none|
|» » » link|object|false|none|none|
|» » » » href|string|true|none|none|
|» » » » rel|string|true|none|none|
|» » » » type|string|false|none|none|
|» » » » hreflang|string|false|none|none|
|» » » » title|string|false|none|none|
|» » » » length|integer|false|none|none|
|» » » » templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|» » » » href|string|true|none|none|
|» » » » variables|object|false|none|none|
|» » » » » title|string|true|none|title of the query|
|» » » » » description|string|true|none|description of the query|
|» » » » » output_formats|[string]|true|none|list of output formats supported by the Position query|
|» » » » » default_output_format|string|true|none|default output format for the Position query|
|» » » » » crs_details|[object]|true|none|List of key/value definitions for the CRS's supported by the Position query.  The key is the query parameter and the value is the Well Known Text description|
|» » » » » » crs|string|true|none|name of the coordinate reference system, used as the value in the crs query parameter to define the required output CRS|
|» » » » » » wkt|string|true|none|Well Known text description of the coordinate reference system|
|» » » » » query_type|string|false|none|Type of EDR query|
|» » » » » within_units|[string]|false|none|list of distance units radius values can be specified in|
|» » area|object|false|none|none|
|» » » link|object|false|none|none|
|» » » » href|string|true|none|none|
|» » » » rel|string|true|none|none|
|» » » » type|string|false|none|none|
|» » » » hreflang|string|false|none|none|
|» » » » title|string|false|none|none|
|» » » » length|integer|false|none|none|
|» » » » templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|» » » » href|string|true|none|none|
|» » » » variables|object|false|none|none|
|» » » » » title|string|true|none|title of the query|
|» » » » » description|string|true|none|description of the query|
|» » » » » output_formats|[string]|true|none|list of output formats supported by the Position query|
|» » » » » default_output_format|string|true|none|default output format for the Position query|
|» » » » » crs_details|[object]|true|none|List of key/value definitions for the CRS's supported by the Position query.  The key is the query parameter and the value is the Well Known Text description|
|» » » » » » crs|string|true|none|name of the coordinate reference system, used as the value in the crs query parameter to define the required output CRS|
|» » » » » » wkt|string|true|none|Well Known text description of the coordinate reference system|
|» » » » » query_type|string|false|none|Type of EDR query|
|» » cube|object|false|none|none|
|» » » link|object|false|none|none|
|» » » » href|string|true|none|none|
|» » » » rel|string|true|none|none|
|» » » » type|string|false|none|none|
|» » » » hreflang|string|false|none|none|
|» » » » title|string|false|none|none|
|» » » » length|integer|false|none|none|
|» » » » templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|» » » » href|string|true|none|none|
|» » » » variables|object|false|none|none|
|» » » » » title|string|true|none|title of the query|
|» » » » » description|string|true|none|description of the query|
|» » » » » output_formats|[string]|true|none|list of output formats supported by the Position query|
|» » » » » default_output_format|string|true|none|default output format for the Position query|
|» » » » » crs_details|[object]|true|none|List of key/value definitions for the CRS's supported by the Position query.  The key is the query parameter and the value is the Well Known Text description|
|» » » » » » crs|string|true|none|name of the coordinate reference system, used as the value in the crs query parameter to define the required output CRS|
|» » » » » » wkt|string|true|none|Well Known text description of the coordinate reference system|
|» » » » » query_type|string|false|none|Type of EDR query|
|» » » » » height_units|[string]|true|none|list of z distance units vertical values can be specified in|
|» » trajectory|object|false|none|none|
|» » » link|object|false|none|none|
|» » » » href|string|true|none|none|
|» » » » rel|string|true|none|none|
|» » » » type|string|false|none|none|
|» » » » hreflang|string|false|none|none|
|» » » » title|string|false|none|none|
|» » » » length|integer|false|none|none|
|» » » » templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|» » » » href|string|true|none|none|
|» » » » variables|object|false|none|none|
|» » » » » title|string|true|none|title of the query|
|» » » » » description|string|true|none|description of the query|
|» » » » » output_formats|[string]|true|none|list of output formats supported by the Position query|
|» » » » » default_output_format|string|true|none|default output format for the Position query|
|» » » » » crs_details|[object]|true|none|List of key/value definitions for the CRS's supported by the Position query.  The key is the query parameter and the value is the Well Known Text description|
|» » » » » » crs|string|true|none|name of the coordinate reference system, used as the value in the crs query parameter to define the required output CRS|
|» » » » » » wkt|string|true|none|Well Known text description of the coordinate reference system|
|» » » » » query_type|string|false|none|Type of EDR query|
|» » corridor|object|false|none|none|
|» » » link|object|false|none|none|
|» » » » href|string|true|none|none|
|» » » » rel|string|true|none|none|
|» » » » type|string|false|none|none|
|» » » » hreflang|string|false|none|none|
|» » » » title|string|false|none|none|
|» » » » length|integer|false|none|none|
|» » » » templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|» » » » href|string|true|none|none|
|» » » » variables|object|false|none|none|
|» » » » » title|string|true|none|title of the query|
|» » » » » description|string|true|none|description of the query|
|» » » » » output_formats|[string]|true|none|list of output formats supported by the Position query|
|» » » » » default_output_format|string|true|none|default output format for the Position query|
|» » » » » crs_details|[object]|true|none|List of key/value definitions for the CRS's supported by the Position query.  The key is the query parameter and the value is the Well Known Text description|
|» » » » » » crs|string|true|none|name of the coordinate reference system, used as the value in the crs query parameter to define the required output CRS|
|» » » » » » wkt|string|true|none|Well Known text description of the coordinate reference system|
|» » » » » query_type|string|false|none|Type of EDR query|
|» » » » » width_units|[string]|true|none|list of width distance units distance values can be specified in|
|» » » » » height_units|[string]|true|none|list of height distance units distance values can be specified in|
|» » locations|object|false|none|none|
|» » » link|object|false|none|none|
|» » » » href|string|true|none|none|
|» » » » rel|string|true|none|none|
|» » » » type|string|false|none|none|
|» » » » hreflang|string|false|none|none|
|» » » » title|string|false|none|none|
|» » » » length|integer|false|none|none|
|» » » » templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|» » » » href|string|true|none|none|
|» » » » variables|object|false|none|none|
|» » » » » title|string|true|none|title of the query|
|» » » » » description|string|true|none|description of the query|
|» » » » » output_formats|[string]|true|none|list of output formats supported by the Position query|
|» » » » » default_output_format|string|true|none|default output format for the Position query|
|» » » » » crs_details|[object]|true|none|List of key/value definitions for the CRS's supported by the Position query.  The key is the query parameter and the value is the Well Known Text description|
|» » » » » » crs|string|true|none|name of the coordinate reference system, used as the value in the crs query parameter to define the required output CRS|
|» » » » » » wkt|string|true|none|Well Known text description of the coordinate reference system|
|» » » » » query_type|string|false|none|Type of EDR query|
|» » items|object|false|none|none|
|» » » link|object|false|none|none|
|» » » » href|string|true|none|none|
|» » » » rel|string|true|none|none|
|» » » » type|string|false|none|none|
|» » » » hreflang|string|false|none|none|
|» » » » title|string|false|none|none|
|» » » » length|integer|false|none|none|
|» » » » templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|» » » » href|string|true|none|none|
|» » » » variables|object|false|none|Property to contain any extra metadata information that is specific to an individual data queries|
|» » » » » title|string|false|none|title of the query|
|» » » » » description|string|false|none|description of the query|
|» » » » » query_type|string|false|none|Type of EDR query|
|» » instances|object|false|none|none|
|» » » link|object|false|none|none|
|» » » » href|string|true|none|none|
|» » » » rel|string|true|none|none|
|» » » » type|string|false|none|none|
|» » » » hreflang|string|false|none|none|
|» » » » title|string|false|none|none|
|» » » » length|integer|false|none|none|
|» » » » templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|» » » » href|string|true|none|none|
|» » » » variables|object|false|none|Property to contain any extra metadata information that is specific to an individual data queries|
|» » » » » title|string|false|none|title of the query|
|» » » » » description|string|false|none|description of the query|
|» » » » » query_type|string|false|none|Instances of collection|
|» crs|[string]|true|none|list of the coordinate reference systems the collection results can support|
|» output_formats|[string]|true|none|list of formats the results can be presented in|
|» parameter_names|object|true|none|list of the data parameters available in the collection|
|» » **additionalProperties**|[object]|false|none|none|
|» » » type|string|true|none|type|
|» » » description|string|false|none|none|
|» » » label|string|false|none|none|
|» » » dataType|string|false|none|Data type of returned parameter|
|» » » unit|object|false|none|definition of data units|
|» » » » label|object|false|none|none|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » symbol|object \| string|false|none|none|
|» » » » » *oneOf*|object|false|none|Information about the symbol used to describe the units|
|» » » » » value|string|true|none|representation of the units symbol|
|» » » » » type|string|true|none|uri to detailed desxcription of the units|
|» » » » » *oneOf*|string|false|none|none|
|» » » » id|string|false|none|none|
|» » » » *anyOf*|object|false|none|none|
|» » » » *anyOf*|object|false|none|none|
|» » » » *anyOf*|object|false|none|none|
|» » » observedProperty|object|true|none|Description of the property|
|» » » » id|string|false|none|URI linking to an external registry which contains the definitive definition of<br>the observed property|
|» » » » label|string \| object|true|none|none|
|» » » » » *oneOf*|string|false|none|none|
|» » » » » *oneOf*|object|false|none|none|
|» » » » description|string|false|none|none|
|» » » » categories|[object]|false|none|none|
|» » » » » id|string|true|none|URI linking to an external registry which contains the definitive definition of<br>the observed property|
|» » » » » label|string \| object|true|none|none|
|» » » » » » *oneOf*|string|false|none|none|
|» » » » » » *oneOf*|object|false|none|none|
|» » » » » description|string \| object|false|none|none|
|» » » » » » *oneOf*|string|false|none|none|
|» » » » » » *oneOf*|object|false|none|none|
|» » » » » » en|string|true|none|none|
|» » » categoryEncoding|object|false|none|none|
|» » » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » » *oneOf*|integer|false|none|none|
|» » » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|» » » extent|object|false|none|The extent of the information in the collection. In the Core only spatial and temporal<br>extents are specified. Extensions may add additional members to represent other<br>extents, for example, thermal or pressure ranges.|
|» » » » spatial|object|false|none|The spatial extent of the information in the collection.|
|» » » » » bbox|[[number]]|true|none|One or more bounding boxes that describe the spatial extent of the dataset.<br>In the Core only a single bounding box is supported. Extensions may support<br>additional areas. If multiple areas are provided, the union of the bounding<br>boxes describes the spatial extent.|
|» » » » » » *oneOf*|[number]|false|none|none|
|*anonymous*|[number]|false|none|none|
|» » » » » » *oneOf*|[number]|false|none|none|
|*anonymous*|[number]|false|none|none|
|» » » » » values|object|false|none|Provides information about the spatial resolution available in the collection<br>for the x and y coordinates  <br>as number of repetitions / minimum value / interval (e.g. "R720/0/0.5") <br>or a list of the values (e.g. 0, 0.5, 1.0, 1.5 ... 715, 720)|
|» » » » » » x|[string]|true|none|x coordinates as number of repetitions / minimum value / interval <br>(e.g. "R720/0/0.5") or a list of the values <br>(e.g. 0, 0.5, 1.0, 1.5 ... 715, 720)|
|» » » » » » y|[string]|true|none|y coordinates as number of repetitions / minimum value / interval <br>(e.g. "R361/90/-0.5") or a list of the values <br>(e.g. 90, 89.5, 89, 88.5 ... -89.5,-90)|
|» » » » » crs|string|true|none|Coordinate reference system of the coordinates in the spatial extent<br>(property `bbox`). The default reference system is WGS 84 longitude/latitude.<br>In the Core this is the only supported coordinate reference system.<br>Extensions may support additional coordinate reference systems |
|» » » » » name|string|false|none|Name of the vertical coordinate reference system|
|» » » » temporal|object|false|none|The temporal extent of the information in the collection.|
|» » » » » interval|[[string \| null]]|true|none|RFC3339 compliant Date and Time|
|» » » » » values|[string \| null]|false|none|Provides information about the time intervals available in the collection <br>as ISO8601 compliant dates, either as a time range specified <br>as start time / end time  (e.g. 2017-11-14T09:00Z/2017-11-14T21:00Z)  or<br>as number of repetitions / start time / interval (e.g. R4/2017-11-14T21:00Z/PT3H) <br>or a list of time values (e.g.<br>2017-11-14T09:00Z,2017-11-14T12:00Z,2017-11-14T15:00Z,2017-11-14T18:00Z,2017-11-14T21:00Z)|
|» » » » » trs|string|true|none|Coordinate reference system of the coordinates in the temporal extent<br>(property `interval`). The default reference system is the Gregorian calendar.<br>In the Core this is the only supported temporal coordinate reference system.<br>Extensions may support additional temporal coordinate reference systems |
|» » » » » name|string|false|none|Name of the temporal coordinate reference system|
|» » » » vertical|object|false|none|The vertical extent of the information in the collection.|
|» » » » » interval|[[string \| null]]|true|none|If multiple intervals are provided, the union of the intervals describes the vertical extent.|
|» » » » » values|[string \| null]|false|none|Vertical level intervals that data in the collection is available at <br>these can be defined as follows:<br>min level / max level (e.g. "2/100") or <br>as number of repetitions / start level / interval (e.g."R5/100/50") <br>or a list of vertical levels (e.g. "2",10,"80","100"}<br>The value `null` is supported and indicates an open vertical interval.|
|» » » » » vrs|string|true|none|Coordinate reference system of the coordinates in the vertical extent<br>(property `interval`). |
|» » » » » name|string|false|none|Name of the vertical coordinate reference system|
|» » » » custom|[object]|false|none|The custom extents available in the collection.|
|» » » » » id|string|true|none|The name of the custom dimension.|
|» » » » » interval|[[string \| null]]|true|none|If multiple intervals are provided, the union of the intervals describes the custom extent.|
|» » » » » values|[string \| null]|false|none|values that  data in the collection is available at <br>these can be defined as follows:<br>min level / max level (e.g. "2/100") or <br>as number of repetitions / start level / interval (e.g."R5/100/50") <br>or a list of custom dimension values (e.g. "25",50,"75"}<br>The value `null` is supported and indicates an open custom interval.|
|» » » » » reference|string|true|none|URI to a definition or description of the custom dimension|
|» » » id|string|false|none|Unique ID of the parameter, this is the value used for querying the data|
|» » » measurementType|object|false|none|Approach to calculating the data values|
|» » » » method|string|true|none|none|
|» » » » duration|string|false|none|The time duration that the value was calculated for as an RFC3339 duration value.  If the method value is instantaneous this value is not required.|

#### Enumerated Values

|Property|Value|
|---|---|
|» » » » » query_type|position|
|» » » » » query_type|radius|
|» » » » » query_type|area|
|» » » » » query_type|cube|
|» » » » » query_type|trajectory|
|» » » » » query_type|corridor|
|» » » » » query_type|locations|
|» » » » » query_type|items|
|» » » » » query_type|instances|
|» » » type|Parameter|
|» » » dataType|integer|
|» » » dataType|float|
|» » » dataType|string|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

<h1 id="ogc-api---environmental-data-retrieval-standard-collection-metadata">Collection metadata</h1>

Description of the information available from the collections

## List query types supported by the collection

<a id="opIdgetQueries"></a>

> Code samples

```bash
curl https://example.org/edr/collections/string \
  -H 'Accept: application/json'
```

`GET /collections/{collectionId}`

This will provide information about the query types that are supported by the chosen collection Use content negotiation to request HTML or JSON

<h3 id="list-query-types-supported-by-the-collection-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|f|query|string|false|format to return the data response in|

> Example responses

> 200 Response

```json
{
  "links": {
    "href": "https://example.org/service/description.html",
    "hreflang": "en",
    "rel": "service-doc",
    "type": "text/html",
    "title": ""
  },
  "id": "Metar data",
  "title": "Metar observations",
  "description": "Last 24 hours Metar observations",
  "keywords": [
    "string"
  ],
  "extent": {
    "spatial": {
      "bbox": [
        [
          -180,
          -90,
          180,
          90
        ]
      ],
      "values": {
        "x": [
          "string"
        ],
        "y": [
          "string"
        ]
      },
      "crs": "GEOGCS[\"WGS 84\",DATUM[\"WGS_1984\",SPHEROID[\"WGS 84\",6378137,298.257223563,AUTHORITY[\"EPSG\",\"7030\"]],AUTHORITY[\"EPSG\",\"6326\"]],PRIMEM[\"Greenwich\",0,AUTHORITY[\"EPSG\",\"8901\"]],UNIT[\"degree\",0.01745329251994328,AUTHORITY[\"EPSG\",\"9122\"]],AUTHORITY[\"EPSG\",\"4326\"]]",
      "name": "string"
    },
    "temporal": {
      "interval": [
        [
          "2020-11-12T12:15Z",
          "2020-11-12T12:15Z"
        ]
      ],
      "values": [
        [
          "R12/2022-01-14T09:00Z/PT1H",
          "R4/2022-01-14T21:00Z/PT3H",
          "R4/2022-01-15T09:00Z/PT6H"
        ]
      ],
      "trs": "TIMECRS[\"DateTime\",TDATUM[\"Gregorian Calendar\"],CS[TemporalDateTime,1],AXIS[\"Time (T)\",future]]",
      "name": "string"
    },
    "vertical": {
      "interval": [
        [
          [
            "2",
            "100"
          ]
        ]
      ],
      "values": [
        [
          "R20/1000/-50"
        ]
      ],
      "vrs": "VERTCS[\"WGS_1984\",DATUM[\"D_WGS_1984\",SPHEROID[\"WGS_1984\",6378137.0,298.257223563]],PARAMETER[\"Vertical_Shift\",0.0],PARAMETER[\"Direction\",1.0],UNIT[\"Meter\",1.0]],AXIS[\"Up\",UP]",
      "name": "string"
    },
    "custom": [
      {
        "id": "members",
        "interval": [
          [
            [
              "0",
              "50"
            ]
          ]
        ],
        "values": [
          [
            "R20/0/5"
          ]
        ],
        "reference": "https://en.wikipedia.org/wiki/Percentile"
      }
    ]
  },
  "data_queries": {
    "position": {
      "link": {
        "href": "https://example.com/collections/monitoringsites/position",
        "rel": "alternate",
        "type": "application/geo+json",
        "hreflang": "en",
        "title": "Monitoring site name",
        "length": 0,
        "templated": true,
        "variables": {
          "title": "Position query",
          "description": "Query to return data for a defined well known text point",
          "output_formats": "CoverageJSON",
          "default_output_format": "string",
          "crs_details": [
            {
              "crs": "native",
              "wkt": "GEOGCS[\"WGS 84\",DATUM[\"WGS_1984\",SPHEROID[\"WGS 84\",6378137,298.257223563,AUTHORITY[\"EPSG\",\"7030\"]],AUTHORITY[\"EPSG\",\"6326\"]],PRIMEM[\"Greenwich\",0,AUTHORITY[\"EPSG\",\"8901\"]],UNIT[\"degree\",0.01745329251994328,AUTHORITY[\"EPSG\",\"9122\"]],AUTHORITY[\"EPSG\",\"4326\"]]"
            }
          ],
          "query_type": "position"
        }
      }
    },
    "radius": {
      "link": {
        "href": "https://example.com/collections/monitoringsites/radius",
        "rel": "alternate",
        "type": "application/geo+json",
        "hreflang": "en",
        "title": "Monitoring site name",
        "length": 0,
        "templated": true,
        "variables": {
          "title": "Position query",
          "description": "Query to return data for a defined well known text point",
          "output_formats": "CoverageJSON",
          "default_output_format": "string",
          "crs_details": [
            {
              "crs": "native",
              "wkt": "GEOGCS[\"WGS 84\",DATUM[\"WGS_1984\",SPHEROID[\"WGS 84\",6378137,298.257223563,AUTHORITY[\"EPSG\",\"7030\"]],AUTHORITY[\"EPSG\",\"6326\"]],PRIMEM[\"Greenwich\",0,AUTHORITY[\"EPSG\",\"8901\"]],UNIT[\"degree\",0.01745329251994328,AUTHORITY[\"EPSG\",\"9122\"]],AUTHORITY[\"EPSG\",\"4326\"]]"
            }
          ],
          "query_type": "radius",
          "within_units": "km"
        }
      }
    },
    "area": {
      "link": {
        "href": "https://example.com/collections/monitoringsites/area",
        "rel": "alternate",
        "type": "application/geo+json",
        "hreflang": "en",
        "title": "Monitoring site name",
        "length": 0,
        "templated": true,
        "variables": {
          "title": "Position query",
          "description": "Query to return data for a defined well known text point",
          "output_formats": "CoverageJSON",
          "default_output_format": "string",
          "crs_details": [
            {
              "crs": "native",
              "wkt": "GEOGCS[\"WGS 84\",DATUM[\"WGS_1984\",SPHEROID[\"WGS 84\",6378137,298.257223563,AUTHORITY[\"EPSG\",\"7030\"]],AUTHORITY[\"EPSG\",\"6326\"]],PRIMEM[\"Greenwich\",0,AUTHORITY[\"EPSG\",\"8901\"]],UNIT[\"degree\",0.01745329251994328,AUTHORITY[\"EPSG\",\"9122\"]],AUTHORITY[\"EPSG\",\"4326\"]]"
            }
          ],
          "query_type": "area"
        }
      }
    },
    "cube": {
      "link": {
        "href": "https://example.com/collections/monitoringsites/cube",
        "rel": "alternate",
        "type": "application/geo+json",
        "hreflang": "en",
        "title": "Monitoring site name",
        "length": 0,
        "templated": true,
        "variables": {
          "title": "Position query",
          "description": "Query to return data for a defined well known text point",
          "output_formats": "CoverageJSON",
          "default_output_format": "string",
          "crs_details": [
            {
              "crs": "native",
              "wkt": "GEOGCS[\"WGS 84\",DATUM[\"WGS_1984\",SPHEROID[\"WGS 84\",6378137,298.257223563,AUTHORITY[\"EPSG\",\"7030\"]],AUTHORITY[\"EPSG\",\"6326\"]],PRIMEM[\"Greenwich\",0,AUTHORITY[\"EPSG\",\"8901\"]],UNIT[\"degree\",0.01745329251994328,AUTHORITY[\"EPSG\",\"9122\"]],AUTHORITY[\"EPSG\",\"4326\"]]"
            }
          ],
          "query_type": "cube",
          "height_units": "m"
        }
      }
    },
    "trajectory": {
      "link": {
        "href": "https://example.com/collections/monitoringsites/trajectory",
        "rel": "alternate",
        "type": "application/geo+json",
        "hreflang": "en",
        "title": "Monitoring site name",
        "length": 0,
        "templated": true,
        "variables": {
          "title": "Position query",
          "description": "Query to return data for a defined well known text point",
          "output_formats": "CoverageJSON",
          "default_output_format": "string",
          "crs_details": [
            {
              "crs": "native",
              "wkt": "GEOGCS[\"WGS 84\",DATUM[\"WGS_1984\",SPHEROID[\"WGS 84\",6378137,298.257223563,AUTHORITY[\"EPSG\",\"7030\"]],AUTHORITY[\"EPSG\",\"6326\"]],PRIMEM[\"Greenwich\",0,AUTHORITY[\"EPSG\",\"8901\"]],UNIT[\"degree\",0.01745329251994328,AUTHORITY[\"EPSG\",\"9122\"]],AUTHORITY[\"EPSG\",\"4326\"]]"
            }
          ],
          "query_type": "trajectory"
        }
      }
    },
    "corridor": {
      "link": {
        "href": "https://example.com/collections/monitoringsites/corridor",
        "rel": "alternate",
        "type": "application/geo+json",
        "hreflang": "en",
        "title": "Monitoring site name",
        "length": 0,
        "templated": true,
        "variables": {
          "title": "Position query",
          "description": "Query to return data for a defined well known text point",
          "output_formats": "CoverageJSON",
          "default_output_format": "string",
          "crs_details": [
            {
              "crs": "native",
              "wkt": "GEOGCS[\"WGS 84\",DATUM[\"WGS_1984\",SPHEROID[\"WGS 84\",6378137,298.257223563,AUTHORITY[\"EPSG\",\"7030\"]],AUTHORITY[\"EPSG\",\"6326\"]],PRIMEM[\"Greenwich\",0,AUTHORITY[\"EPSG\",\"8901\"]],UNIT[\"degree\",0.01745329251994328,AUTHORITY[\"EPSG\",\"9122\"]],AUTHORITY[\"EPSG\",\"4326\"]]"
            }
          ],
          "query_type": "corridor",
          "width_units": "km",
          "height_units": "hPa"
        }
      }
    },
    "locations": {
      "link": {
        "href": "https://example.com/collections/monitoringsites/locations",
        "rel": "alternate",
        "type": "application/geo+json",
        "hreflang": "en",
        "title": "Monitoring site name",
        "length": 0,
        "templated": true,
        "variables": {
          "title": "Position query",
          "description": "Query to return data for a defined well known text point",
          "output_formats": "CoverageJSON",
          "default_output_format": "string",
          "crs_details": [
            {
              "crs": "native",
              "wkt": "GEOGCS[\"WGS 84\",DATUM[\"WGS_1984\",SPHEROID[\"WGS 84\",6378137,298.257223563,AUTHORITY[\"EPSG\",\"7030\"]],AUTHORITY[\"EPSG\",\"6326\"]],PRIMEM[\"Greenwich\",0,AUTHORITY[\"EPSG\",\"8901\"]],UNIT[\"degree\",0.01745329251994328,AUTHORITY[\"EPSG\",\"9122\"]],AUTHORITY[\"EPSG\",\"4326\"]]"
            }
          ],
          "query_type": "locations"
        }
      }
    },
    "items": {
      "link": {
        "href": "https://example.com/collections/monitoringsites/items",
        "rel": "alternate",
        "type": "application/geo+json",
        "hreflang": "en",
        "title": "Monitoring site name",
        "length": 0,
        "templated": true,
        "variables": {
          "title": "Items query",
          "description": "Query to return data for a defined well known text point",
          "query_type": "items"
        }
      }
    },
    "instances": {
      "link": {
        "href": "https://example.com/collections/monitoringsites/instances",
        "rel": "alternate",
        "type": "application/geo+json",
        "hreflang": "en",
        "title": "Monitoring site name",
        "length": 0,
        "templated": true,
        "variables": {
          "title": "Instances query",
          "description": "Instances of collection each representing different versions",
          "query_type": "instances"
        }
      }
    }
  },
  "crs": [
    "string"
  ],
  "output_formats": "CoverageJSON",
  "parameter_names": {
    "property1": [
      {
        "type": "Parameter",
        "id": "sea_ice",
        "description": "Sea Ice concentration (ice=1;no ice=0)",
        "unit": {
          "label": "Ratio",
          "symbol": {
            "value": "1",
            "type": "https://www.opengis.net/def/uom/UCUM/"
          }
        },
        "observedProperty": {
          "id": "https://vocab.nerc.ac.uk/standard_name/sea_ice_area_fraction/",
          "label": "Sea Ice Concentration"
        }
      }
    ],
    "property2": [
      {
        "type": "Parameter",
        "id": "sea_ice",
        "description": "Sea Ice concentration (ice=1;no ice=0)",
        "unit": {
          "label": "Ratio",
          "symbol": {
            "value": "1",
            "type": "https://www.opengis.net/def/uom/UCUM/"
          }
        },
        "observedProperty": {
          "id": "https://vocab.nerc.ac.uk/standard_name/sea_ice_area_fraction/",
          "label": "Sea Ice Concentration"
        }
      }
    ]
  }
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="list-query-types-supported-by-the-collection-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Metadata about the {collectionId} collection shared by this API|Inline|
|default|Default|An error occured.|Inline|

<h3 id="list-query-types-supported-by-the-collection-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|links|[object]|true|none|none|
|» href|string|true|none|none|
|» rel|string|true|none|none|
|» type|string|false|none|none|
|» hreflang|string|false|none|none|
|» title|string|false|none|none|
|» length|integer|false|none|none|
|» templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|id|string|true|none|id of the collection|
|title|string|false|none|title of the collection|
|description|string|false|none|description of the collection|
|keywords|[string]|false|none|List of keywords which help to describe the collection|
|extent|object|true|none|The extent of the information in the collection. In the Core only spatial and temporal<br>extents are specified. Extensions may add additional members to represent other<br>extents, for example, thermal or pressure ranges.|
|» spatial|object|false|none|The spatial extent of the information in the collection.|
|» » bbox|[[number]]|true|none|One or more bounding boxes that describe the spatial extent of the dataset.<br>In the Core only a single bounding box is supported. Extensions may support<br>additional areas. If multiple areas are provided, the union of the bounding<br>boxes describes the spatial extent.|
|» » » *oneOf*|[number]|false|none|none|
|*anonymous*|[number]|false|none|none|
|» » » *oneOf*|[number]|false|none|none|
|*anonymous*|[number]|false|none|none|
|» » values|object|false|none|Provides information about the spatial resolution available in the collection<br>for the x and y coordinates  <br>as number of repetitions / minimum value / interval (e.g. "R720/0/0.5") <br>or a list of the values (e.g. 0, 0.5, 1.0, 1.5 ... 715, 720)|
|» » » x|[string]|true|none|x coordinates as number of repetitions / minimum value / interval <br>(e.g. "R720/0/0.5") or a list of the values <br>(e.g. 0, 0.5, 1.0, 1.5 ... 715, 720)|
|» » » y|[string]|true|none|y coordinates as number of repetitions / minimum value / interval <br>(e.g. "R361/90/-0.5") or a list of the values <br>(e.g. 90, 89.5, 89, 88.5 ... -89.5,-90)|
|» » crs|string|true|none|Coordinate reference system of the coordinates in the spatial extent<br>(property `bbox`). The default reference system is WGS 84 longitude/latitude.<br>In the Core this is the only supported coordinate reference system.<br>Extensions may support additional coordinate reference systems |
|» » name|string|false|none|Name of the vertical coordinate reference system|
|» temporal|object|false|none|The temporal extent of the information in the collection.|
|» » interval|[[string \| null]]|true|none|RFC3339 compliant Date and Time|
|» » values|[string \| null]|false|none|Provides information about the time intervals available in the collection <br>as ISO8601 compliant dates, either as a time range specified <br>as start time / end time  (e.g. 2017-11-14T09:00Z/2017-11-14T21:00Z)  or<br>as number of repetitions / start time / interval (e.g. R4/2017-11-14T21:00Z/PT3H) <br>or a list of time values (e.g.<br>2017-11-14T09:00Z,2017-11-14T12:00Z,2017-11-14T15:00Z,2017-11-14T18:00Z,2017-11-14T21:00Z)|
|» » trs|string|true|none|Coordinate reference system of the coordinates in the temporal extent<br>(property `interval`). The default reference system is the Gregorian calendar.<br>In the Core this is the only supported temporal coordinate reference system.<br>Extensions may support additional temporal coordinate reference systems |
|» » name|string|false|none|Name of the temporal coordinate reference system|
|» vertical|object|false|none|The vertical extent of the information in the collection.|
|» » interval|[[string \| null]]|true|none|If multiple intervals are provided, the union of the intervals describes the vertical extent.|
|» » values|[string \| null]|false|none|Vertical level intervals that data in the collection is available at <br>these can be defined as follows:<br>min level / max level (e.g. "2/100") or <br>as number of repetitions / start level / interval (e.g."R5/100/50") <br>or a list of vertical levels (e.g. "2",10,"80","100"}<br>The value `null` is supported and indicates an open vertical interval.|
|» » vrs|string|true|none|Coordinate reference system of the coordinates in the vertical extent<br>(property `interval`). |
|» » name|string|false|none|Name of the vertical coordinate reference system|
|» custom|[object]|false|none|The custom extents available in the collection.|
|» » id|string|true|none|The name of the custom dimension.|
|» » interval|[[string \| null]]|true|none|If multiple intervals are provided, the union of the intervals describes the custom extent.|
|» » values|[string \| null]|false|none|values that  data in the collection is available at <br>these can be defined as follows:<br>min level / max level (e.g. "2/100") or <br>as number of repetitions / start level / interval (e.g."R5/100/50") <br>or a list of custom dimension values (e.g. "25",50,"75"}<br>The value `null` is supported and indicates an open custom interval.|
|» » reference|string|true|none|URI to a definition or description of the custom dimension|
|data_queries|object|true|none|Detailed information relevant to individual query types|
|» position|object|false|none|none|
|» » link|object|false|none|none|
|» » » href|string|true|none|none|
|» » » rel|string|true|none|none|
|» » » type|string|false|none|none|
|» » » hreflang|string|false|none|none|
|» » » title|string|false|none|none|
|» » » length|integer|false|none|none|
|» » » templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|» » » href|string|true|none|none|
|» » » variables|object|false|none|none|
|» » » » title|string|true|none|title of the query|
|» » » » description|string|true|none|description of the query|
|» » » » output_formats|[string]|true|none|list of output formats supported by the Position query|
|» » » » default_output_format|string|true|none|default output format for the Position query|
|» » » » crs_details|[object]|true|none|List of key/value definitions for the CRS's supported by the Position query.  The key is the query parameter and the value is the Well Known Text description|
|» » » » » crs|string|true|none|name of the coordinate reference system, used as the value in the crs query parameter to define the required output CRS|
|» » » » » wkt|string|true|none|Well Known text description of the coordinate reference system|
|» » » » query_type|string|true|none|Type of EDR query|
|» radius|object|false|none|none|
|» » link|object|false|none|none|
|» » » href|string|true|none|none|
|» » » rel|string|true|none|none|
|» » » type|string|false|none|none|
|» » » hreflang|string|false|none|none|
|» » » title|string|false|none|none|
|» » » length|integer|false|none|none|
|» » » templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|» » » href|string|true|none|none|
|» » » variables|object|false|none|none|
|» » » » title|string|true|none|title of the query|
|» » » » description|string|true|none|description of the query|
|» » » » output_formats|[string]|true|none|list of output formats supported by the Position query|
|» » » » default_output_format|string|true|none|default output format for the Position query|
|» » » » crs_details|[object]|true|none|List of key/value definitions for the CRS's supported by the Position query.  The key is the query parameter and the value is the Well Known Text description|
|» » » » » crs|string|true|none|name of the coordinate reference system, used as the value in the crs query parameter to define the required output CRS|
|» » » » » wkt|string|true|none|Well Known text description of the coordinate reference system|
|» » » » query_type|string|false|none|Type of EDR query|
|» » » » within_units|[string]|false|none|list of distance units radius values can be specified in|
|» area|object|false|none|none|
|» » link|object|false|none|none|
|» » » href|string|true|none|none|
|» » » rel|string|true|none|none|
|» » » type|string|false|none|none|
|» » » hreflang|string|false|none|none|
|» » » title|string|false|none|none|
|» » » length|integer|false|none|none|
|» » » templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|» » » href|string|true|none|none|
|» » » variables|object|false|none|none|
|» » » » title|string|true|none|title of the query|
|» » » » description|string|true|none|description of the query|
|» » » » output_formats|[string]|true|none|list of output formats supported by the Position query|
|» » » » default_output_format|string|true|none|default output format for the Position query|
|» » » » crs_details|[object]|true|none|List of key/value definitions for the CRS's supported by the Position query.  The key is the query parameter and the value is the Well Known Text description|
|» » » » » crs|string|true|none|name of the coordinate reference system, used as the value in the crs query parameter to define the required output CRS|
|» » » » » wkt|string|true|none|Well Known text description of the coordinate reference system|
|» » » » query_type|string|false|none|Type of EDR query|
|» cube|object|false|none|none|
|» » link|object|false|none|none|
|» » » href|string|true|none|none|
|» » » rel|string|true|none|none|
|» » » type|string|false|none|none|
|» » » hreflang|string|false|none|none|
|» » » title|string|false|none|none|
|» » » length|integer|false|none|none|
|» » » templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|» » » href|string|true|none|none|
|» » » variables|object|false|none|none|
|» » » » title|string|true|none|title of the query|
|» » » » description|string|true|none|description of the query|
|» » » » output_formats|[string]|true|none|list of output formats supported by the Position query|
|» » » » default_output_format|string|true|none|default output format for the Position query|
|» » » » crs_details|[object]|true|none|List of key/value definitions for the CRS's supported by the Position query.  The key is the query parameter and the value is the Well Known Text description|
|» » » » » crs|string|true|none|name of the coordinate reference system, used as the value in the crs query parameter to define the required output CRS|
|» » » » » wkt|string|true|none|Well Known text description of the coordinate reference system|
|» » » » query_type|string|false|none|Type of EDR query|
|» » » » height_units|[string]|true|none|list of z distance units vertical values can be specified in|
|» trajectory|object|false|none|none|
|» » link|object|false|none|none|
|» » » href|string|true|none|none|
|» » » rel|string|true|none|none|
|» » » type|string|false|none|none|
|» » » hreflang|string|false|none|none|
|» » » title|string|false|none|none|
|» » » length|integer|false|none|none|
|» » » templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|» » » href|string|true|none|none|
|» » » variables|object|false|none|none|
|» » » » title|string|true|none|title of the query|
|» » » » description|string|true|none|description of the query|
|» » » » output_formats|[string]|true|none|list of output formats supported by the Position query|
|» » » » default_output_format|string|true|none|default output format for the Position query|
|» » » » crs_details|[object]|true|none|List of key/value definitions for the CRS's supported by the Position query.  The key is the query parameter and the value is the Well Known Text description|
|» » » » » crs|string|true|none|name of the coordinate reference system, used as the value in the crs query parameter to define the required output CRS|
|» » » » » wkt|string|true|none|Well Known text description of the coordinate reference system|
|» » » » query_type|string|false|none|Type of EDR query|
|» corridor|object|false|none|none|
|» » link|object|false|none|none|
|» » » href|string|true|none|none|
|» » » rel|string|true|none|none|
|» » » type|string|false|none|none|
|» » » hreflang|string|false|none|none|
|» » » title|string|false|none|none|
|» » » length|integer|false|none|none|
|» » » templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|» » » href|string|true|none|none|
|» » » variables|object|false|none|none|
|» » » » title|string|true|none|title of the query|
|» » » » description|string|true|none|description of the query|
|» » » » output_formats|[string]|true|none|list of output formats supported by the Position query|
|» » » » default_output_format|string|true|none|default output format for the Position query|
|» » » » crs_details|[object]|true|none|List of key/value definitions for the CRS's supported by the Position query.  The key is the query parameter and the value is the Well Known Text description|
|» » » » » crs|string|true|none|name of the coordinate reference system, used as the value in the crs query parameter to define the required output CRS|
|» » » » » wkt|string|true|none|Well Known text description of the coordinate reference system|
|» » » » query_type|string|false|none|Type of EDR query|
|» » » » width_units|[string]|true|none|list of width distance units distance values can be specified in|
|» » » » height_units|[string]|true|none|list of height distance units distance values can be specified in|
|» locations|object|false|none|none|
|» » link|object|false|none|none|
|» » » href|string|true|none|none|
|» » » rel|string|true|none|none|
|» » » type|string|false|none|none|
|» » » hreflang|string|false|none|none|
|» » » title|string|false|none|none|
|» » » length|integer|false|none|none|
|» » » templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|» » » href|string|true|none|none|
|» » » variables|object|false|none|none|
|» » » » title|string|true|none|title of the query|
|» » » » description|string|true|none|description of the query|
|» » » » output_formats|[string]|true|none|list of output formats supported by the Position query|
|» » » » default_output_format|string|true|none|default output format for the Position query|
|» » » » crs_details|[object]|true|none|List of key/value definitions for the CRS's supported by the Position query.  The key is the query parameter and the value is the Well Known Text description|
|» » » » » crs|string|true|none|name of the coordinate reference system, used as the value in the crs query parameter to define the required output CRS|
|» » » » » wkt|string|true|none|Well Known text description of the coordinate reference system|
|» » » » query_type|string|false|none|Type of EDR query|
|» items|object|false|none|none|
|» » link|object|false|none|none|
|» » » href|string|true|none|none|
|» » » rel|string|true|none|none|
|» » » type|string|false|none|none|
|» » » hreflang|string|false|none|none|
|» » » title|string|false|none|none|
|» » » length|integer|false|none|none|
|» » » templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|» » » href|string|true|none|none|
|» » » variables|object|false|none|Property to contain any extra metadata information that is specific to an individual data queries|
|» » » » title|string|false|none|title of the query|
|» » » » description|string|false|none|description of the query|
|» » » » query_type|string|false|none|Type of EDR query|
|» instances|object|false|none|none|
|» » link|object|false|none|none|
|» » » href|string|true|none|none|
|» » » rel|string|true|none|none|
|» » » type|string|false|none|none|
|» » » hreflang|string|false|none|none|
|» » » title|string|false|none|none|
|» » » length|integer|false|none|none|
|» » » templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|» » » href|string|true|none|none|
|» » » variables|object|false|none|Property to contain any extra metadata information that is specific to an individual data queries|
|» » » » title|string|false|none|title of the query|
|» » » » description|string|false|none|description of the query|
|» » » » query_type|string|false|none|Instances of collection|
|crs|[string]|true|none|list of the coordinate reference systems the collection results can support|
|output_formats|[string]|true|none|list of formats the results can be presented in|
|parameter_names|object|true|none|list of the data parameters available in the collection|
|» **additionalProperties**|[object]|false|none|none|
|» » type|string|true|none|type|
|» » description|string|false|none|none|
|» » label|string|false|none|none|
|» » dataType|string|false|none|Data type of returned parameter|
|» » unit|object|false|none|definition of data units|
|» » » label|object|false|none|none|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|object \| string|false|none|none|
|» » » » *oneOf*|object|false|none|Information about the symbol used to describe the units|
|» » » » value|string|true|none|representation of the units symbol|
|» » » » type|string|true|none|uri to detailed desxcription of the units|
|» » » » *oneOf*|string|false|none|none|
|» » » id|string|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » observedProperty|object|true|none|Description of the property|
|» » » id|string|false|none|URI linking to an external registry which contains the definitive definition of<br>the observed property|
|» » » label|string \| object|true|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » description|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|URI linking to an external registry which contains the definitive definition of<br>the observed property|
|» » » » label|string \| object|true|none|none|
|» » » » » *oneOf*|string|false|none|none|
|» » » » » *oneOf*|object|false|none|none|
|» » » » description|string \| object|false|none|none|
|» » » » » *oneOf*|string|false|none|none|
|» » » » » *oneOf*|object|false|none|none|
|» » » » » en|string|true|none|none|
|» » categoryEncoding|object|false|none|none|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|» » extent|object|false|none|The extent of the information in the collection. In the Core only spatial and temporal<br>extents are specified. Extensions may add additional members to represent other<br>extents, for example, thermal or pressure ranges.|
|» » » spatial|object|false|none|The spatial extent of the information in the collection.|
|» » » » bbox|[[number]]|true|none|One or more bounding boxes that describe the spatial extent of the dataset.<br>In the Core only a single bounding box is supported. Extensions may support<br>additional areas. If multiple areas are provided, the union of the bounding<br>boxes describes the spatial extent.|
|» » » » » *oneOf*|[number]|false|none|none|
|*anonymous*|[number]|false|none|none|
|» » » » » *oneOf*|[number]|false|none|none|
|*anonymous*|[number]|false|none|none|
|» » » » values|object|false|none|Provides information about the spatial resolution available in the collection<br>for the x and y coordinates  <br>as number of repetitions / minimum value / interval (e.g. "R720/0/0.5") <br>or a list of the values (e.g. 0, 0.5, 1.0, 1.5 ... 715, 720)|
|» » » » » x|[string]|true|none|x coordinates as number of repetitions / minimum value / interval <br>(e.g. "R720/0/0.5") or a list of the values <br>(e.g. 0, 0.5, 1.0, 1.5 ... 715, 720)|
|» » » » » y|[string]|true|none|y coordinates as number of repetitions / minimum value / interval <br>(e.g. "R361/90/-0.5") or a list of the values <br>(e.g. 90, 89.5, 89, 88.5 ... -89.5,-90)|
|» » » » crs|string|true|none|Coordinate reference system of the coordinates in the spatial extent<br>(property `bbox`). The default reference system is WGS 84 longitude/latitude.<br>In the Core this is the only supported coordinate reference system.<br>Extensions may support additional coordinate reference systems |
|» » » » name|string|false|none|Name of the vertical coordinate reference system|
|» » » temporal|object|false|none|The temporal extent of the information in the collection.|
|» » » » interval|[[string \| null]]|true|none|RFC3339 compliant Date and Time|
|» » » » values|[string \| null]|false|none|Provides information about the time intervals available in the collection <br>as ISO8601 compliant dates, either as a time range specified <br>as start time / end time  (e.g. 2017-11-14T09:00Z/2017-11-14T21:00Z)  or<br>as number of repetitions / start time / interval (e.g. R4/2017-11-14T21:00Z/PT3H) <br>or a list of time values (e.g.<br>2017-11-14T09:00Z,2017-11-14T12:00Z,2017-11-14T15:00Z,2017-11-14T18:00Z,2017-11-14T21:00Z)|
|» » » » trs|string|true|none|Coordinate reference system of the coordinates in the temporal extent<br>(property `interval`). The default reference system is the Gregorian calendar.<br>In the Core this is the only supported temporal coordinate reference system.<br>Extensions may support additional temporal coordinate reference systems |
|» » » » name|string|false|none|Name of the temporal coordinate reference system|
|» » » vertical|object|false|none|The vertical extent of the information in the collection.|
|» » » » interval|[[string \| null]]|true|none|If multiple intervals are provided, the union of the intervals describes the vertical extent.|
|» » » » values|[string \| null]|false|none|Vertical level intervals that data in the collection is available at <br>these can be defined as follows:<br>min level / max level (e.g. "2/100") or <br>as number of repetitions / start level / interval (e.g."R5/100/50") <br>or a list of vertical levels (e.g. "2",10,"80","100"}<br>The value `null` is supported and indicates an open vertical interval.|
|» » » » vrs|string|true|none|Coordinate reference system of the coordinates in the vertical extent<br>(property `interval`). |
|» » » » name|string|false|none|Name of the vertical coordinate reference system|
|» » » custom|[object]|false|none|The custom extents available in the collection.|
|» » » » id|string|true|none|The name of the custom dimension.|
|» » » » interval|[[string \| null]]|true|none|If multiple intervals are provided, the union of the intervals describes the custom extent.|
|» » » » values|[string \| null]|false|none|values that  data in the collection is available at <br>these can be defined as follows:<br>min level / max level (e.g. "2/100") or <br>as number of repetitions / start level / interval (e.g."R5/100/50") <br>or a list of custom dimension values (e.g. "25",50,"75"}<br>The value `null` is supported and indicates an open custom interval.|
|» » » » reference|string|true|none|URI to a definition or description of the custom dimension|
|» » id|string|false|none|Unique ID of the parameter, this is the value used for querying the data|
|» » measurementType|object|false|none|Approach to calculating the data values|
|» » » method|string|true|none|none|
|» » » duration|string|false|none|The time duration that the value was calculated for as an RFC3339 duration value.  If the method value is instantaneous this value is not required.|

#### Enumerated Values

|Property|Value|
|---|---|
|» » » » query_type|position|
|» » » » query_type|radius|
|» » » » query_type|area|
|» » » » query_type|cube|
|» » » » query_type|trajectory|
|» » » » query_type|corridor|
|» » » » query_type|locations|
|» » » » query_type|items|
|» » » » query_type|instances|
|» » type|Parameter|
|» » dataType|integer|
|» » dataType|float|
|» » dataType|string|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

<h1 id="ogc-api---environmental-data-retrieval-standard-instance-metadata">Instance metadata</h1>

Description of the information available from the instances of a collection

## List data instances of {collectionId}

<a id="opIdgetCollectionInstances"></a>

> Code samples

```bash
curl https://example.org/edr/collections/string/instances \
  -H 'Accept: application/json'
```

`GET /collections/{collectionId}/instances`

This will provide list of the avalable instances of the collection Use content negotiation to request HTML or JSON.

<h3 id="list-data-instances-of-collectionid-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|f|query|string|false|format to return the data response in|
|collectionId|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "links": {
    "href": "https://example.org/edr/collections/the_collection_id/instances",
    "hreflang": "en",
    "rel": "self",
    "type": "application/json"
  },
  "instances": [
    {
      "links": {
        "href": "https://example.org/service/description.html",
        "hreflang": "en",
        "rel": "service-doc",
        "type": "text/html",
        "title": ""
      },
      "id": "Metar data",
      "title": "Metar observations",
      "description": "Last 24 hours Metar observations",
      "keywords": [
        "string"
      ],
      "extent": {
        "spatial": {
          "bbox": [
            [
              -180,
              -90,
              180,
              90
            ]
          ],
          "values": {
            "x": [
              "string"
            ],
            "y": [
              "string"
            ]
          },
          "crs": "GEOGCS[\"WGS 84\",DATUM[\"WGS_1984\",SPHEROID[\"WGS 84\",6378137,298.257223563,AUTHORITY[\"EPSG\",\"7030\"]],AUTHORITY[\"EPSG\",\"6326\"]],PRIMEM[\"Greenwich\",0,AUTHORITY[\"EPSG\",\"8901\"]],UNIT[\"degree\",0.01745329251994328,AUTHORITY[\"EPSG\",\"9122\"]],AUTHORITY[\"EPSG\",\"4326\"]]",
          "name": "string"
        },
        "temporal": {
          "interval": [
            [
              "2020-11-12T12:15Z",
              "2020-11-12T12:15Z"
            ]
          ],
          "values": [
            [
              "R12/2022-01-14T09:00Z/PT1H",
              "R4/2022-01-14T21:00Z/PT3H",
              "R4/2022-01-15T09:00Z/PT6H"
            ]
          ],
          "trs": "TIMECRS[\"DateTime\",TDATUM[\"Gregorian Calendar\"],CS[TemporalDateTime,1],AXIS[\"Time (T)\",future]]",
          "name": "string"
        },
        "vertical": {
          "interval": [
            [
              [
                "2",
                "100"
              ]
            ]
          ],
          "values": [
            [
              "R20/1000/-50"
            ]
          ],
          "vrs": "VERTCS[\"WGS_1984\",DATUM[\"D_WGS_1984\",SPHEROID[\"WGS_1984\",6378137.0,298.257223563]],PARAMETER[\"Vertical_Shift\",0.0],PARAMETER[\"Direction\",1.0],UNIT[\"Meter\",1.0]],AXIS[\"Up\",UP]",
          "name": "string"
        },
        "custom": [
          {
            "id": "members",
            "interval": [
              [
                [
                  "0",
                  "50"
                ]
              ]
            ],
            "values": [
              [
                "R20/0/5"
              ]
            ],
            "reference": "https://en.wikipedia.org/wiki/Percentile"
          }
        ]
      },
      "data_queries": {
        "position": {
          "link": {
            "href": "https://example.com/collections/monitoringsites/position",
            "rel": "alternate",
            "type": "application/geo+json",
            "hreflang": "en",
            "title": "Monitoring site name",
            "length": 0,
            "templated": true,
            "variables": {
              "title": "Position query",
              "description": "Query to return data for a defined well known text point",
              "output_formats": "CoverageJSON",
              "default_output_format": "string",
              "crs_details": [
                {
                  "crs": "native",
                  "wkt": "GEOGCS[\"WGS 84\",DATUM[\"WGS_1984\",SPHEROID[\"WGS 84\",6378137,298.257223563,AUTHORITY[\"EPSG\",\"7030\"]],AUTHORITY[\"EPSG\",\"6326\"]],PRIMEM[\"Greenwich\",0,AUTHORITY[\"EPSG\",\"8901\"]],UNIT[\"degree\",0.01745329251994328,AUTHORITY[\"EPSG\",\"9122\"]],AUTHORITY[\"EPSG\",\"4326\"]]"
                }
              ],
              "query_type": "position"
            }
          }
        },
        "radius": {
          "link": {
            "href": "https://example.com/collections/monitoringsites/radius",
            "rel": "alternate",
            "type": "application/geo+json",
            "hreflang": "en",
            "title": "Monitoring site name",
            "length": 0,
            "templated": true,
            "variables": {
              "title": "Position query",
              "description": "Query to return data for a defined well known text point",
              "output_formats": "CoverageJSON",
              "default_output_format": "string",
              "crs_details": [
                {
                  "crs": "native",
                  "wkt": "GEOGCS[\"WGS 84\",DATUM[\"WGS_1984\",SPHEROID[\"WGS 84\",6378137,298.257223563,AUTHORITY[\"EPSG\",\"7030\"]],AUTHORITY[\"EPSG\",\"6326\"]],PRIMEM[\"Greenwich\",0,AUTHORITY[\"EPSG\",\"8901\"]],UNIT[\"degree\",0.01745329251994328,AUTHORITY[\"EPSG\",\"9122\"]],AUTHORITY[\"EPSG\",\"4326\"]]"
                }
              ],
              "query_type": "radius",
              "within_units": "km"
            }
          }
        },
        "area": {
          "link": {
            "href": "https://example.com/collections/monitoringsites/area",
            "rel": "alternate",
            "type": "application/geo+json",
            "hreflang": "en",
            "title": "Monitoring site name",
            "length": 0,
            "templated": true,
            "variables": {
              "title": "Position query",
              "description": "Query to return data for a defined well known text point",
              "output_formats": "CoverageJSON",
              "default_output_format": "string",
              "crs_details": [
                {
                  "crs": "native",
                  "wkt": "GEOGCS[\"WGS 84\",DATUM[\"WGS_1984\",SPHEROID[\"WGS 84\",6378137,298.257223563,AUTHORITY[\"EPSG\",\"7030\"]],AUTHORITY[\"EPSG\",\"6326\"]],PRIMEM[\"Greenwich\",0,AUTHORITY[\"EPSG\",\"8901\"]],UNIT[\"degree\",0.01745329251994328,AUTHORITY[\"EPSG\",\"9122\"]],AUTHORITY[\"EPSG\",\"4326\"]]"
                }
              ],
              "query_type": "area"
            }
          }
        },
        "cube": {
          "link": {
            "href": "https://example.com/collections/monitoringsites/cube",
            "rel": "alternate",
            "type": "application/geo+json",
            "hreflang": "en",
            "title": "Monitoring site name",
            "length": 0,
            "templated": true,
            "variables": {
              "title": "Position query",
              "description": "Query to return data for a defined well known text point",
              "output_formats": "CoverageJSON",
              "default_output_format": "string",
              "crs_details": [
                {
                  "crs": "native",
                  "wkt": "GEOGCS[\"WGS 84\",DATUM[\"WGS_1984\",SPHEROID[\"WGS 84\",6378137,298.257223563,AUTHORITY[\"EPSG\",\"7030\"]],AUTHORITY[\"EPSG\",\"6326\"]],PRIMEM[\"Greenwich\",0,AUTHORITY[\"EPSG\",\"8901\"]],UNIT[\"degree\",0.01745329251994328,AUTHORITY[\"EPSG\",\"9122\"]],AUTHORITY[\"EPSG\",\"4326\"]]"
                }
              ],
              "query_type": "cube",
              "height_units": "m"
            }
          }
        },
        "trajectory": {
          "link": {
            "href": "https://example.com/collections/monitoringsites/trajectory",
            "rel": "alternate",
            "type": "application/geo+json",
            "hreflang": "en",
            "title": "Monitoring site name",
            "length": 0,
            "templated": true,
            "variables": {
              "title": "Position query",
              "description": "Query to return data for a defined well known text point",
              "output_formats": "CoverageJSON",
              "default_output_format": "string",
              "crs_details": [
                {
                  "crs": "native",
                  "wkt": "GEOGCS[\"WGS 84\",DATUM[\"WGS_1984\",SPHEROID[\"WGS 84\",6378137,298.257223563,AUTHORITY[\"EPSG\",\"7030\"]],AUTHORITY[\"EPSG\",\"6326\"]],PRIMEM[\"Greenwich\",0,AUTHORITY[\"EPSG\",\"8901\"]],UNIT[\"degree\",0.01745329251994328,AUTHORITY[\"EPSG\",\"9122\"]],AUTHORITY[\"EPSG\",\"4326\"]]"
                }
              ],
              "query_type": "trajectory"
            }
          }
        },
        "corridor": {
          "link": {
            "href": "https://example.com/collections/monitoringsites/corridor",
            "rel": "alternate",
            "type": "application/geo+json",
            "hreflang": "en",
            "title": "Monitoring site name",
            "length": 0,
            "templated": true,
            "variables": {
              "title": "Position query",
              "description": "Query to return data for a defined well known text point",
              "output_formats": "CoverageJSON",
              "default_output_format": "string",
              "crs_details": [
                {
                  "crs": "native",
                  "wkt": "GEOGCS[\"WGS 84\",DATUM[\"WGS_1984\",SPHEROID[\"WGS 84\",6378137,298.257223563,AUTHORITY[\"EPSG\",\"7030\"]],AUTHORITY[\"EPSG\",\"6326\"]],PRIMEM[\"Greenwich\",0,AUTHORITY[\"EPSG\",\"8901\"]],UNIT[\"degree\",0.01745329251994328,AUTHORITY[\"EPSG\",\"9122\"]],AUTHORITY[\"EPSG\",\"4326\"]]"
                }
              ],
              "query_type": "corridor",
              "width_units": "km",
              "height_units": "hPa"
            }
          }
        },
        "locations": {
          "link": {
            "href": "https://example.com/collections/monitoringsites/locations",
            "rel": "alternate",
            "type": "application/geo+json",
            "hreflang": "en",
            "title": "Monitoring site name",
            "length": 0,
            "templated": true,
            "variables": {
              "title": "Position query",
              "description": "Query to return data for a defined well known text point",
              "output_formats": "CoverageJSON",
              "default_output_format": "string",
              "crs_details": [
                {
                  "crs": "native",
                  "wkt": "GEOGCS[\"WGS 84\",DATUM[\"WGS_1984\",SPHEROID[\"WGS 84\",6378137,298.257223563,AUTHORITY[\"EPSG\",\"7030\"]],AUTHORITY[\"EPSG\",\"6326\"]],PRIMEM[\"Greenwich\",0,AUTHORITY[\"EPSG\",\"8901\"]],UNIT[\"degree\",0.01745329251994328,AUTHORITY[\"EPSG\",\"9122\"]],AUTHORITY[\"EPSG\",\"4326\"]]"
                }
              ],
              "query_type": "locations"
            }
          }
        },
        "items": {
          "link": {
            "href": "https://example.com/collections/monitoringsites/items",
            "rel": "alternate",
            "type": "application/geo+json",
            "hreflang": "en",
            "title": "Monitoring site name",
            "length": 0,
            "templated": true,
            "variables": {
              "title": "Items query",
              "description": "Query to return data for a defined well known text point",
              "query_type": "items"
            }
          }
        },
        "instances": {
          "link": {
            "href": "https://example.com/collections/monitoringsites/instances",
            "rel": "alternate",
            "type": "application/geo+json",
            "hreflang": "en",
            "title": "Monitoring site name",
            "length": 0,
            "templated": true,
            "variables": {
              "title": "Instances query",
              "description": "Instances of collection each representing different versions",
              "query_type": "instances"
            }
          }
        }
      },
      "crs": [
        "string"
      ],
      "output_formats": "CoverageJSON",
      "parameter_names": {
        "property1": [
          {
            "type": "Parameter",
            "id": "sea_ice",
            "description": "Sea Ice concentration (ice=1;no ice=0)",
            "unit": {
              "label": "Ratio",
              "symbol": {
                "value": "1",
                "type": "https://www.opengis.net/def/uom/UCUM/"
              }
            },
            "observedProperty": {
              "id": "https://vocab.nerc.ac.uk/standard_name/sea_ice_area_fraction/",
              "label": "Sea Ice Concentration"
            }
          }
        ],
        "property2": [
          {
            "type": "Parameter",
            "id": "sea_ice",
            "description": "Sea Ice concentration (ice=1;no ice=0)",
            "unit": {
              "label": "Ratio",
              "symbol": {
                "value": "1",
                "type": "https://www.opengis.net/def/uom/UCUM/"
              }
            },
            "observedProperty": {
              "id": "https://vocab.nerc.ac.uk/standard_name/sea_ice_area_fraction/",
              "label": "Sea Ice Concentration"
            }
          }
        ]
      }
    }
  ]
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="list-data-instances-of-collectionid-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Metadata about the instance of {collectionId} collection shared by this API|Inline|
|default|Default|An error occured.|Inline|

<h3 id="list-data-instances-of-collectionid-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|links|[object]|true|none|none|
|» href|string|true|none|none|
|» rel|string|true|none|none|
|» type|string|false|none|none|
|» hreflang|string|false|none|none|
|» title|string|false|none|none|
|» length|integer|false|none|none|
|» templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|instances|[object]|true|none|none|
|» links|[object]|true|none|none|
|» » href|string|true|none|none|
|» » rel|string|true|none|none|
|» » type|string|false|none|none|
|» » hreflang|string|false|none|none|
|» » title|string|false|none|none|
|» » length|integer|false|none|none|
|» » templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|» id|string|true|none|id of the collection|
|» title|string|false|none|title of the collection|
|» description|string|false|none|description of the collection|
|» keywords|[string]|false|none|List of keywords which help to describe the collection|
|» extent|object|true|none|The extent of the information in the collection. In the Core only spatial and temporal<br>extents are specified. Extensions may add additional members to represent other<br>extents, for example, thermal or pressure ranges.|
|» » spatial|object|false|none|The spatial extent of the information in the collection.|
|» » » bbox|[[number]]|true|none|One or more bounding boxes that describe the spatial extent of the dataset.<br>In the Core only a single bounding box is supported. Extensions may support<br>additional areas. If multiple areas are provided, the union of the bounding<br>boxes describes the spatial extent.|
|» » » » *oneOf*|[number]|false|none|none|
|*anonymous*|[number]|false|none|none|
|» » » » *oneOf*|[number]|false|none|none|
|*anonymous*|[number]|false|none|none|
|» » » values|object|false|none|Provides information about the spatial resolution available in the collection<br>for the x and y coordinates  <br>as number of repetitions / minimum value / interval (e.g. "R720/0/0.5") <br>or a list of the values (e.g. 0, 0.5, 1.0, 1.5 ... 715, 720)|
|» » » » x|[string]|true|none|x coordinates as number of repetitions / minimum value / interval <br>(e.g. "R720/0/0.5") or a list of the values <br>(e.g. 0, 0.5, 1.0, 1.5 ... 715, 720)|
|» » » » y|[string]|true|none|y coordinates as number of repetitions / minimum value / interval <br>(e.g. "R361/90/-0.5") or a list of the values <br>(e.g. 90, 89.5, 89, 88.5 ... -89.5,-90)|
|» » » crs|string|true|none|Coordinate reference system of the coordinates in the spatial extent<br>(property `bbox`). The default reference system is WGS 84 longitude/latitude.<br>In the Core this is the only supported coordinate reference system.<br>Extensions may support additional coordinate reference systems |
|» » » name|string|false|none|Name of the vertical coordinate reference system|
|» » temporal|object|false|none|The temporal extent of the information in the collection.|
|» » » interval|[[string \| null]]|true|none|RFC3339 compliant Date and Time|
|» » » values|[string \| null]|false|none|Provides information about the time intervals available in the collection <br>as ISO8601 compliant dates, either as a time range specified <br>as start time / end time  (e.g. 2017-11-14T09:00Z/2017-11-14T21:00Z)  or<br>as number of repetitions / start time / interval (e.g. R4/2017-11-14T21:00Z/PT3H) <br>or a list of time values (e.g.<br>2017-11-14T09:00Z,2017-11-14T12:00Z,2017-11-14T15:00Z,2017-11-14T18:00Z,2017-11-14T21:00Z)|
|» » » trs|string|true|none|Coordinate reference system of the coordinates in the temporal extent<br>(property `interval`). The default reference system is the Gregorian calendar.<br>In the Core this is the only supported temporal coordinate reference system.<br>Extensions may support additional temporal coordinate reference systems |
|» » » name|string|false|none|Name of the temporal coordinate reference system|
|» » vertical|object|false|none|The vertical extent of the information in the collection.|
|» » » interval|[[string \| null]]|true|none|If multiple intervals are provided, the union of the intervals describes the vertical extent.|
|» » » values|[string \| null]|false|none|Vertical level intervals that data in the collection is available at <br>these can be defined as follows:<br>min level / max level (e.g. "2/100") or <br>as number of repetitions / start level / interval (e.g."R5/100/50") <br>or a list of vertical levels (e.g. "2",10,"80","100"}<br>The value `null` is supported and indicates an open vertical interval.|
|» » » vrs|string|true|none|Coordinate reference system of the coordinates in the vertical extent<br>(property `interval`). |
|» » » name|string|false|none|Name of the vertical coordinate reference system|
|» » custom|[object]|false|none|The custom extents available in the collection.|
|» » » id|string|true|none|The name of the custom dimension.|
|» » » interval|[[string \| null]]|true|none|If multiple intervals are provided, the union of the intervals describes the custom extent.|
|» » » values|[string \| null]|false|none|values that  data in the collection is available at <br>these can be defined as follows:<br>min level / max level (e.g. "2/100") or <br>as number of repetitions / start level / interval (e.g."R5/100/50") <br>or a list of custom dimension values (e.g. "25",50,"75"}<br>The value `null` is supported and indicates an open custom interval.|
|» » » reference|string|true|none|URI to a definition or description of the custom dimension|
|» data_queries|object|true|none|Detailed information relevant to individual query types|
|» » position|object|false|none|none|
|» » » link|object|false|none|none|
|» » » » href|string|true|none|none|
|» » » » rel|string|true|none|none|
|» » » » type|string|false|none|none|
|» » » » hreflang|string|false|none|none|
|» » » » title|string|false|none|none|
|» » » » length|integer|false|none|none|
|» » » » templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|» » » » href|string|true|none|none|
|» » » » variables|object|false|none|none|
|» » » » » title|string|true|none|title of the query|
|» » » » » description|string|true|none|description of the query|
|» » » » » output_formats|[string]|true|none|list of output formats supported by the Position query|
|» » » » » default_output_format|string|true|none|default output format for the Position query|
|» » » » » crs_details|[object]|true|none|List of key/value definitions for the CRS's supported by the Position query.  The key is the query parameter and the value is the Well Known Text description|
|» » » » » » crs|string|true|none|name of the coordinate reference system, used as the value in the crs query parameter to define the required output CRS|
|» » » » » » wkt|string|true|none|Well Known text description of the coordinate reference system|
|» » » » » query_type|string|true|none|Type of EDR query|
|» » radius|object|false|none|none|
|» » » link|object|false|none|none|
|» » » » href|string|true|none|none|
|» » » » rel|string|true|none|none|
|» » » » type|string|false|none|none|
|» » » » hreflang|string|false|none|none|
|» » » » title|string|false|none|none|
|» » » » length|integer|false|none|none|
|» » » » templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|» » » » href|string|true|none|none|
|» » » » variables|object|false|none|none|
|» » » » » title|string|true|none|title of the query|
|» » » » » description|string|true|none|description of the query|
|» » » » » output_formats|[string]|true|none|list of output formats supported by the Position query|
|» » » » » default_output_format|string|true|none|default output format for the Position query|
|» » » » » crs_details|[object]|true|none|List of key/value definitions for the CRS's supported by the Position query.  The key is the query parameter and the value is the Well Known Text description|
|» » » » » » crs|string|true|none|name of the coordinate reference system, used as the value in the crs query parameter to define the required output CRS|
|» » » » » » wkt|string|true|none|Well Known text description of the coordinate reference system|
|» » » » » query_type|string|false|none|Type of EDR query|
|» » » » » within_units|[string]|false|none|list of distance units radius values can be specified in|
|» » area|object|false|none|none|
|» » » link|object|false|none|none|
|» » » » href|string|true|none|none|
|» » » » rel|string|true|none|none|
|» » » » type|string|false|none|none|
|» » » » hreflang|string|false|none|none|
|» » » » title|string|false|none|none|
|» » » » length|integer|false|none|none|
|» » » » templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|» » » » href|string|true|none|none|
|» » » » variables|object|false|none|none|
|» » » » » title|string|true|none|title of the query|
|» » » » » description|string|true|none|description of the query|
|» » » » » output_formats|[string]|true|none|list of output formats supported by the Position query|
|» » » » » default_output_format|string|true|none|default output format for the Position query|
|» » » » » crs_details|[object]|true|none|List of key/value definitions for the CRS's supported by the Position query.  The key is the query parameter and the value is the Well Known Text description|
|» » » » » » crs|string|true|none|name of the coordinate reference system, used as the value in the crs query parameter to define the required output CRS|
|» » » » » » wkt|string|true|none|Well Known text description of the coordinate reference system|
|» » » » » query_type|string|false|none|Type of EDR query|
|» » cube|object|false|none|none|
|» » » link|object|false|none|none|
|» » » » href|string|true|none|none|
|» » » » rel|string|true|none|none|
|» » » » type|string|false|none|none|
|» » » » hreflang|string|false|none|none|
|» » » » title|string|false|none|none|
|» » » » length|integer|false|none|none|
|» » » » templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|» » » » href|string|true|none|none|
|» » » » variables|object|false|none|none|
|» » » » » title|string|true|none|title of the query|
|» » » » » description|string|true|none|description of the query|
|» » » » » output_formats|[string]|true|none|list of output formats supported by the Position query|
|» » » » » default_output_format|string|true|none|default output format for the Position query|
|» » » » » crs_details|[object]|true|none|List of key/value definitions for the CRS's supported by the Position query.  The key is the query parameter and the value is the Well Known Text description|
|» » » » » » crs|string|true|none|name of the coordinate reference system, used as the value in the crs query parameter to define the required output CRS|
|» » » » » » wkt|string|true|none|Well Known text description of the coordinate reference system|
|» » » » » query_type|string|false|none|Type of EDR query|
|» » » » » height_units|[string]|true|none|list of z distance units vertical values can be specified in|
|» » trajectory|object|false|none|none|
|» » » link|object|false|none|none|
|» » » » href|string|true|none|none|
|» » » » rel|string|true|none|none|
|» » » » type|string|false|none|none|
|» » » » hreflang|string|false|none|none|
|» » » » title|string|false|none|none|
|» » » » length|integer|false|none|none|
|» » » » templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|» » » » href|string|true|none|none|
|» » » » variables|object|false|none|none|
|» » » » » title|string|true|none|title of the query|
|» » » » » description|string|true|none|description of the query|
|» » » » » output_formats|[string]|true|none|list of output formats supported by the Position query|
|» » » » » default_output_format|string|true|none|default output format for the Position query|
|» » » » » crs_details|[object]|true|none|List of key/value definitions for the CRS's supported by the Position query.  The key is the query parameter and the value is the Well Known Text description|
|» » » » » » crs|string|true|none|name of the coordinate reference system, used as the value in the crs query parameter to define the required output CRS|
|» » » » » » wkt|string|true|none|Well Known text description of the coordinate reference system|
|» » » » » query_type|string|false|none|Type of EDR query|
|» » corridor|object|false|none|none|
|» » » link|object|false|none|none|
|» » » » href|string|true|none|none|
|» » » » rel|string|true|none|none|
|» » » » type|string|false|none|none|
|» » » » hreflang|string|false|none|none|
|» » » » title|string|false|none|none|
|» » » » length|integer|false|none|none|
|» » » » templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|» » » » href|string|true|none|none|
|» » » » variables|object|false|none|none|
|» » » » » title|string|true|none|title of the query|
|» » » » » description|string|true|none|description of the query|
|» » » » » output_formats|[string]|true|none|list of output formats supported by the Position query|
|» » » » » default_output_format|string|true|none|default output format for the Position query|
|» » » » » crs_details|[object]|true|none|List of key/value definitions for the CRS's supported by the Position query.  The key is the query parameter and the value is the Well Known Text description|
|» » » » » » crs|string|true|none|name of the coordinate reference system, used as the value in the crs query parameter to define the required output CRS|
|» » » » » » wkt|string|true|none|Well Known text description of the coordinate reference system|
|» » » » » query_type|string|false|none|Type of EDR query|
|» » » » » width_units|[string]|true|none|list of width distance units distance values can be specified in|
|» » » » » height_units|[string]|true|none|list of height distance units distance values can be specified in|
|» » locations|object|false|none|none|
|» » » link|object|false|none|none|
|» » » » href|string|true|none|none|
|» » » » rel|string|true|none|none|
|» » » » type|string|false|none|none|
|» » » » hreflang|string|false|none|none|
|» » » » title|string|false|none|none|
|» » » » length|integer|false|none|none|
|» » » » templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|» » » » href|string|true|none|none|
|» » » » variables|object|false|none|none|
|» » » » » title|string|true|none|title of the query|
|» » » » » description|string|true|none|description of the query|
|» » » » » output_formats|[string]|true|none|list of output formats supported by the Position query|
|» » » » » default_output_format|string|true|none|default output format for the Position query|
|» » » » » crs_details|[object]|true|none|List of key/value definitions for the CRS's supported by the Position query.  The key is the query parameter and the value is the Well Known Text description|
|» » » » » » crs|string|true|none|name of the coordinate reference system, used as the value in the crs query parameter to define the required output CRS|
|» » » » » » wkt|string|true|none|Well Known text description of the coordinate reference system|
|» » » » » query_type|string|false|none|Type of EDR query|
|» » items|object|false|none|none|
|» » » link|object|false|none|none|
|» » » » href|string|true|none|none|
|» » » » rel|string|true|none|none|
|» » » » type|string|false|none|none|
|» » » » hreflang|string|false|none|none|
|» » » » title|string|false|none|none|
|» » » » length|integer|false|none|none|
|» » » » templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|» » » » href|string|true|none|none|
|» » » » variables|object|false|none|Property to contain any extra metadata information that is specific to an individual data queries|
|» » » » » title|string|false|none|title of the query|
|» » » » » description|string|false|none|description of the query|
|» » » » » query_type|string|false|none|Type of EDR query|
|» » instances|object|false|none|none|
|» » » link|object|false|none|none|
|» » » » href|string|true|none|none|
|» » » » rel|string|true|none|none|
|» » » » type|string|false|none|none|
|» » » » hreflang|string|false|none|none|
|» » » » title|string|false|none|none|
|» » » » length|integer|false|none|none|
|» » » » templated|boolean|false|none|defines if the link href value is a template with values requiring replacement|
|» » » » href|string|true|none|none|
|» » » » variables|object|false|none|Property to contain any extra metadata information that is specific to an individual data queries|
|» » » » » title|string|false|none|title of the query|
|» » » » » description|string|false|none|description of the query|
|» » » » » query_type|string|false|none|Instances of collection|
|» crs|[string]|true|none|list of the coordinate reference systems the collection results can support|
|» output_formats|[string]|true|none|list of formats the results can be presented in|
|» parameter_names|object|true|none|list of the data parameters available in the collection|
|» » **additionalProperties**|[object]|false|none|none|
|» » » type|string|true|none|type|
|» » » description|string|false|none|none|
|» » » label|string|false|none|none|
|» » » dataType|string|false|none|Data type of returned parameter|
|» » » unit|object|false|none|definition of data units|
|» » » » label|object|false|none|none|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » symbol|object \| string|false|none|none|
|» » » » » *oneOf*|object|false|none|Information about the symbol used to describe the units|
|» » » » » value|string|true|none|representation of the units symbol|
|» » » » » type|string|true|none|uri to detailed desxcription of the units|
|» » » » » *oneOf*|string|false|none|none|
|» » » » id|string|false|none|none|
|» » » » *anyOf*|object|false|none|none|
|» » » » *anyOf*|object|false|none|none|
|» » » » *anyOf*|object|false|none|none|
|» » » observedProperty|object|true|none|Description of the property|
|» » » » id|string|false|none|URI linking to an external registry which contains the definitive definition of<br>the observed property|
|» » » » label|string \| object|true|none|none|
|» » » » » *oneOf*|string|false|none|none|
|» » » » » *oneOf*|object|false|none|none|
|» » » » description|string|false|none|none|
|» » » » categories|[object]|false|none|none|
|» » » » » id|string|true|none|URI linking to an external registry which contains the definitive definition of<br>the observed property|
|» » » » » label|string \| object|true|none|none|
|» » » » » » *oneOf*|string|false|none|none|
|» » » » » » *oneOf*|object|false|none|none|
|» » » » » description|string \| object|false|none|none|
|» » » » » » *oneOf*|string|false|none|none|
|» » » » » » *oneOf*|object|false|none|none|
|» » » » » » en|string|true|none|none|
|» » » categoryEncoding|object|false|none|none|
|» » » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » » *oneOf*|integer|false|none|none|
|» » » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|» » » extent|object|false|none|The extent of the information in the collection. In the Core only spatial and temporal<br>extents are specified. Extensions may add additional members to represent other<br>extents, for example, thermal or pressure ranges.|
|» » » » spatial|object|false|none|The spatial extent of the information in the collection.|
|» » » » » bbox|[[number]]|true|none|One or more bounding boxes that describe the spatial extent of the dataset.<br>In the Core only a single bounding box is supported. Extensions may support<br>additional areas. If multiple areas are provided, the union of the bounding<br>boxes describes the spatial extent.|
|» » » » » » *oneOf*|[number]|false|none|none|
|*anonymous*|[number]|false|none|none|
|» » » » » » *oneOf*|[number]|false|none|none|
|*anonymous*|[number]|false|none|none|
|» » » » » values|object|false|none|Provides information about the spatial resolution available in the collection<br>for the x and y coordinates  <br>as number of repetitions / minimum value / interval (e.g. "R720/0/0.5") <br>or a list of the values (e.g. 0, 0.5, 1.0, 1.5 ... 715, 720)|
|» » » » » » x|[string]|true|none|x coordinates as number of repetitions / minimum value / interval <br>(e.g. "R720/0/0.5") or a list of the values <br>(e.g. 0, 0.5, 1.0, 1.5 ... 715, 720)|
|» » » » » » y|[string]|true|none|y coordinates as number of repetitions / minimum value / interval <br>(e.g. "R361/90/-0.5") or a list of the values <br>(e.g. 90, 89.5, 89, 88.5 ... -89.5,-90)|
|» » » » » crs|string|true|none|Coordinate reference system of the coordinates in the spatial extent<br>(property `bbox`). The default reference system is WGS 84 longitude/latitude.<br>In the Core this is the only supported coordinate reference system.<br>Extensions may support additional coordinate reference systems |
|» » » » » name|string|false|none|Name of the vertical coordinate reference system|
|» » » » temporal|object|false|none|The temporal extent of the information in the collection.|
|» » » » » interval|[[string \| null]]|true|none|RFC3339 compliant Date and Time|
|» » » » » values|[string \| null]|false|none|Provides information about the time intervals available in the collection <br>as ISO8601 compliant dates, either as a time range specified <br>as start time / end time  (e.g. 2017-11-14T09:00Z/2017-11-14T21:00Z)  or<br>as number of repetitions / start time / interval (e.g. R4/2017-11-14T21:00Z/PT3H) <br>or a list of time values (e.g.<br>2017-11-14T09:00Z,2017-11-14T12:00Z,2017-11-14T15:00Z,2017-11-14T18:00Z,2017-11-14T21:00Z)|
|» » » » » trs|string|true|none|Coordinate reference system of the coordinates in the temporal extent<br>(property `interval`). The default reference system is the Gregorian calendar.<br>In the Core this is the only supported temporal coordinate reference system.<br>Extensions may support additional temporal coordinate reference systems |
|» » » » » name|string|false|none|Name of the temporal coordinate reference system|
|» » » » vertical|object|false|none|The vertical extent of the information in the collection.|
|» » » » » interval|[[string \| null]]|true|none|If multiple intervals are provided, the union of the intervals describes the vertical extent.|
|» » » » » values|[string \| null]|false|none|Vertical level intervals that data in the collection is available at <br>these can be defined as follows:<br>min level / max level (e.g. "2/100") or <br>as number of repetitions / start level / interval (e.g."R5/100/50") <br>or a list of vertical levels (e.g. "2",10,"80","100"}<br>The value `null` is supported and indicates an open vertical interval.|
|» » » » » vrs|string|true|none|Coordinate reference system of the coordinates in the vertical extent<br>(property `interval`). |
|» » » » » name|string|false|none|Name of the vertical coordinate reference system|
|» » » » custom|[object]|false|none|The custom extents available in the collection.|
|» » » » » id|string|true|none|The name of the custom dimension.|
|» » » » » interval|[[string \| null]]|true|none|If multiple intervals are provided, the union of the intervals describes the custom extent.|
|» » » » » values|[string \| null]|false|none|values that  data in the collection is available at <br>these can be defined as follows:<br>min level / max level (e.g. "2/100") or <br>as number of repetitions / start level / interval (e.g."R5/100/50") <br>or a list of custom dimension values (e.g. "25",50,"75"}<br>The value `null` is supported and indicates an open custom interval.|
|» » » » » reference|string|true|none|URI to a definition or description of the custom dimension|
|» » » id|string|false|none|Unique ID of the parameter, this is the value used for querying the data|
|» » » measurementType|object|false|none|Approach to calculating the data values|
|» » » » method|string|true|none|none|
|» » » » duration|string|false|none|The time duration that the value was calculated for as an RFC3339 duration value.  If the method value is instantaneous this value is not required.|

#### Enumerated Values

|Property|Value|
|---|---|
|» » » » » query_type|position|
|» » » » » query_type|radius|
|» » » » » query_type|area|
|» » » » » query_type|cube|
|» » » » » query_type|trajectory|
|» » » » » query_type|corridor|
|» » » » » query_type|locations|
|» » » » » query_type|items|
|» » » » » query_type|instances|
|» » » type|Parameter|
|» » » dataType|integer|
|» » » dataType|float|
|» » » dataType|string|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

<h1 id="ogc-api---environmental-data-retrieval-standard-collection-data-queries">Collection data queries</h1>

Data queries available.

## Query end point for position queries of collection {collectionId}

<a id="opIdGetDataForPoint"></a>

> Code samples

```bash
curl 'https://example.org/edr/collections/string/position?coords=string' \
  -H 'Accept: application/json'
```

`GET /collections/{collectionId}/position`

Query end point for position queries

<h3 id="query-end-point-for-position-queries-of-collection-collectionid-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|coords|query|string|true|location(s) to return data for, the coordinates are defined by a Well Known Text<br>(wkt) string. to retrieve a single location :<br><br>POINT(x y) i.e. POINT(0 51.48) for Greenwich, London<br><br>And for a list of locations<br><br>MULTIPOINT((x y),(x1 y1),(x2 y2),(x3 y3))<br><br>i.e.<br>MULTIPOINT((38.9 -77),(48.85 2.35),(39.92 116.38),(-35.29 149.1),(51.5 -0.1))<br><br>see https://portal.ogc.org/files/?artifact_id=25355 and <br>https://en.wikipedia.org/wiki/Well-known_text_representation_of_geometry<br><br>the coordinate values will depend on the CRS parameter, if this is not defined<br>the values will be assumed to WGS84 values (i.e x=longitude and y=latitude)<br>|
|z|query|string|false|Define the vertical level to return data from <br>i.e. z=level<br><br>for instance if the 850hPa pressure level is being queried<br><br>z=850<br><br>or a range to return data for all levels between and including 2 defined levels<br>i.e. z=minimum value/maximum value<br><br>for instance if all values between and including 10m and 100m<br><br>z=10/100<br><br>finally a list of height values can be specified<br>i.e. z=value1,value2,value3<br><br>for instance if values at 2m, 10m and 80m are required<br><br>z=2,10,80<br><br>An Arithmetic sequence using Recurring height intervals, the difference is the number of recurrences is defined at the start <br>and the amount to increment the height by is defined at the end<br><br>i.e. z=Rn/min height/height interval<br><br>so if the request was for 20 height levels 50m apart starting at 100m:<br><br>z=R20/100/50<br><br>When not specified data from all available heights SHOULD be returned<br>|
|datetime|query|string|false|Either a date-time or an interval, open or closed. Date and time expressions adhere to RFC 3339. Open intervals are expressed using double-dots.<br>Examples:<br>* A date-time: "2018-02-12T23:20:50Z" * A closed interval: "2018-02-12T00:00:00Z/2018-03-18T12:31:12Z" * Open intervals: "2018-02-12T00:00:00Z/.." or "../2018-03-18T12:31:12Z"<br>Only features that have a temporal property that intersects the value of `datetime` are selected.<br>If a feature has multiple temporal properties, it is the decision of the server whether only a single temporal property is used to determine the extent or all relevant temporal properties.|
|parameter-name|query|string|false|comma delimited list of parameters to retrieve data for.  Valid parameters are listed in the collections metadata|
|crs|query|string|false|identifier (id) of the coordinate system to return data in list of valid crs identifiers for the chosen collection are defined in the metadata responses.  If not supplied the coordinate reference system will default to WGS84.|
|f|query|string|false|format to return the data response in|
|limit|query|number|false|Defines the maximum number of features to return in a request|
|collectionId|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="query-end-point-for-position-queries-of-collection-collectionid-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="query-end-point-for-position-queries-of-collection-collectionid-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Query end point for position queries of collection {collectionId}

<a id="opIdPostDataForPoint"></a>

> Code samples

```bash
curl https://example.org/edr/collections/string/position \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "coords": "string",
    "z": "string",
    "datetime": "string",
    "parameter-name": [
      "string"
    ],
    "crs": "string",
    "f": "string",
    "limit": 0
  }'
```

`POST /collections/{collectionId}/position`

Query end point for position queries

> Body parameter

```json
{
  "coords": "string",
  "z": "string",
  "datetime": "string",
  "parameter-name": [
    "string"
  ],
  "crs": "string",
  "f": "string",
  "limit": 0
}
```

<h3 id="query-end-point-for-position-queries-of-collection-collectionid-1-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|collectionId|path|string|true|none|
|body|body|object|false|none|
|» coords|body|string|true|Well Known Text Point definition|
|» z|body|string|false|none|
|» datetime|body|string|false|none|
|» parameter-name|body|[string]|false|none|
|» crs|body|string|false|none|
|» f|body|string|false|none|
|» limit|body|number|false|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="query-end-point-for-position-queries-of-collection-collectionid-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="query-end-point-for-position-queries-of-collection-collectionid-1-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Query end point for radius queries of collection {collectionId}

<a id="opIdGetDataForRadius"></a>

> Code samples

```bash
curl 'https://example.org/edr/collections/string/radius?coords=string&within=10&within-units=KM' \
  -H 'Accept: application/json'
```

`GET /collections/{collectionId}/radius`

Query end point for to return values within a defined radius of a point queries

<h3 id="query-end-point-for-radius-queries-of-collection-collectionid-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|coords|query|string|true|location(s) to return data for, the coordinates are defined by a Well Known Text<br>(wkt) string. to retrieve a single location :<br><br>POINT(x y) i.e. POINT(0 51.48) for Greenwich, London<br><br>see https://portal.ogc.org/files/?artifact_id=25355 and <br>https://en.wikipedia.org/wiki/Well-known_text_representation_of_geometry<br><br>the coordinate values will depend on the CRS parameter, if this is not defined<br>the values will be assumed to WGS84 values (i.e x=longitude and y=latitude)<br>|
|within|query|number|true|Defines radius of area around defined coordinates to include in the data selection|
|within-units|query|string|true|Distance units for the within parameter|
|z|query|string|false|Define the vertical level to return data from <br>i.e. z=level<br><br>for instance if the 850hPa pressure level is being queried<br><br>z=850<br><br>or a range to return data for all levels between and including 2 defined levels<br>i.e. z=minimum value/maximum value<br><br>for instance if all values between and including 10m and 100m<br><br>z=10/100<br><br>finally a list of height values can be specified<br>i.e. z=value1,value2,value3<br><br>for instance if values at 2m, 10m and 80m are required<br><br>z=2,10,80<br><br>An Arithmetic sequence using Recurring height intervals, the difference is the number of recurrences is defined at the start <br>and the amount to increment the height by is defined at the end<br><br>i.e. z=Rn/min height/height interval<br><br>so if the request was for 20 height levels 50m apart starting at 100m:<br><br>z=R20/100/50<br><br>When not specified data from all available heights SHOULD be returned<br>|
|datetime|query|string|false|Either a date-time or an interval, open or closed. Date and time expressions adhere to RFC 3339. Open intervals are expressed using double-dots.<br>Examples:<br>* A date-time: "2018-02-12T23:20:50Z" * A closed interval: "2018-02-12T00:00:00Z/2018-03-18T12:31:12Z" * Open intervals: "2018-02-12T00:00:00Z/.." or "../2018-03-18T12:31:12Z"<br>Only features that have a temporal property that intersects the value of `datetime` are selected.<br>If a feature has multiple temporal properties, it is the decision of the server whether only a single temporal property is used to determine the extent or all relevant temporal properties.|
|parameter-name|query|string|false|comma delimited list of parameters to retrieve data for.  Valid parameters are listed in the collections metadata|
|crs|query|string|false|identifier (id) of the coordinate system to return data in list of valid crs identifiers for the chosen collection are defined in the metadata responses.  If not supplied the coordinate reference system will default to WGS84.|
|f|query|string|false|format to return the data response in|
|limit|query|number|false|Defines the maximum number of features to return in a request|
|collectionId|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="query-end-point-for-radius-queries-of-collection-collectionid-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="query-end-point-for-radius-queries-of-collection-collectionid-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Query end point for radius queries of collection {collectionId}

<a id="opIdPostDataForRadius"></a>

> Code samples

```bash
curl https://example.org/edr/collections/string/radius \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "coords": "string",
    "within": 0,
    "within-units": "string",
    "z": "string",
    "datetime": "string",
    "parameter-name": [
      "string"
    ],
    "crs": "string",
    "f": "string",
    "limit": 0
  }'
```

`POST /collections/{collectionId}/radius`

Query end point for to return values within a defined radius of a point queries

> Body parameter

```json
{
  "coords": "string",
  "within": 0,
  "within-units": "string",
  "z": "string",
  "datetime": "string",
  "parameter-name": [
    "string"
  ],
  "crs": "string",
  "f": "string",
  "limit": 0
}
```

<h3 id="query-end-point-for-radius-queries-of-collection-collectionid-1-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|collectionId|path|string|true|none|
|body|body|object|false|none|
|» coords|body|string|true|Well Known Text Point definition|
|» within|body|number|true|none|
|» within-units|body|string|true|none|
|» z|body|string|false|none|
|» datetime|body|string|false|none|
|» parameter-name|body|[string]|false|none|
|» crs|body|string|false|none|
|» f|body|string|false|none|
|» limit|body|number|false|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="query-end-point-for-radius-queries-of-collection-collectionid-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="query-end-point-for-radius-queries-of-collection-collectionid-1-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Query end point for area queries of collection {collectionId} defined by a polygon

<a id="opIdGetDataForArea"></a>

> Code samples

```bash
curl 'https://example.org/edr/collections/string/area?coords=string' \
  -H 'Accept: application/json'
```

`GET /collections/{collectionId}/area`

Return the data values for the data area defined by the query parameters

<h3 id="query-end-point-for-area-queries-of-collection-collectionid-defined-by-a-polygon-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|coords|query|string|true|Only data that has a geometry that intersects the area defined by the polygon<br>are selected. <br><br>The polygon is defined using a Well Known Text string following <br><br>coords=POLYGON((x y,x1 y1,x2 y2,...,xn yn x y))<br><br>which are values in the coordinate system defined by the crs query parameter <br>(if crs is not defined the values will be assumed to be WGS84 longitude/latitude coordinates).  <br><br>For instance a polygon that roughly describes an area that contains <br>South West England in WGS84 would look like: <br><br>coords=POLYGON((-6.1 50.3,-4.35 51.4,-2.6 51.6,-2.8 50.6,-5.3 49.9,-6.1,50.3))<br><br>see https://portal.ogc.org/files/?artifact_id=25355 and <br>https://en.wikipedia.org/wiki/Well-known_text_representation_of_geometry<br><br>The coords parameter will only support 2D POLYGON definitions|
|z|query|string|false|Define the vertical level to return data from <br>i.e. z=level<br><br>for instance if the 850hPa pressure level is being queried<br><br>z=850<br><br>or a range to return data for all levels between and including 2 defined levels<br>i.e. z=minimum value/maximum value<br><br>for instance if all values between and including 10m and 100m<br><br>z=10/100<br><br>finally a list of height values can be specified<br>i.e. z=value1,value2,value3<br><br>for instance if values at 2m, 10m and 80m are required<br><br>z=2,10,80<br><br>An Arithmetic sequence using Recurring height intervals, the difference is the number of recurrences is defined at the start <br>and the amount to increment the height by is defined at the end<br><br>i.e. z=Rn/min height/height interval<br><br>so if the request was for 20 height levels 50m apart starting at 100m:<br><br>z=R20/100/50<br><br>When not specified data from all available heights SHOULD be returned<br>|
|datetime|query|string|false|Either a date-time or an interval, open or closed. Date and time expressions adhere to RFC 3339. Open intervals are expressed using double-dots.<br>Examples:<br>* A date-time: "2018-02-12T23:20:50Z" * A closed interval: "2018-02-12T00:00:00Z/2018-03-18T12:31:12Z" * Open intervals: "2018-02-12T00:00:00Z/.." or "../2018-03-18T12:31:12Z"<br>Only features that have a temporal property that intersects the value of `datetime` are selected.<br>If a feature has multiple temporal properties, it is the decision of the server whether only a single temporal property is used to determine the extent or all relevant temporal properties.|
|parameter-name|query|string|false|comma delimited list of parameters to retrieve data for.  Valid parameters are listed in the collections metadata|
|crs|query|string|false|identifier (id) of the coordinate system to return data in list of valid crs identifiers for the chosen collection are defined in the metadata responses.  If not supplied the coordinate reference system will default to WGS84.|
|resolution-x|query|string|false|Defined if the user requires data at a different resolution from the native resolution of the data along the x-axis<br><br>This is a single value it denotes the number of intervals to retrieve data for along the x-axis<br>  <br>  i.e. resolution-x=10 <br>  <br>would retrieve 10 values along the x-axis from the minimum x coordinate to maximum x coordinate (i.e. a value at both the minimum x and maximum x coordinates and 8 values between).<br>|
|resolution-y|query|string|false|Defined if the user requires data at a different resolution from the native resolution of the data along the y-axis<br><br>This is a single value it denotes the number of intervals to retrieve data for along the y-axis<br>  <br>  i.e. resolution-y=10 <br>  <br>would retrieve 10 values along the y-axis from the minimum y coordinate to maximum y coordinate (i.e. a value at both the minimum y and maximum y coordinates and 8 values between).<br>|
|f|query|string|false|format to return the data response in|
|limit|query|number|false|Defines the maximum number of features to return in a request|
|collectionId|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="query-end-point-for-area-queries-of-collection-collectionid-defined-by-a-polygon-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="query-end-point-for-area-queries-of-collection-collectionid-defined-by-a-polygon-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Query end point for area queries of collection {collectionId} defined by a polygon

<a id="opIdPostDataForArea"></a>

> Code samples

```bash
curl https://example.org/edr/collections/string/area \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "coords": "string",
    "z": "string",
    "datetime": "string",
    "parameter-name": [
      "string"
    ],
    "crs": "string",
    "resolution-x": "string",
    "resolution-y": "string",
    "f": "string",
    "limit": 0
  }'
```

`POST /collections/{collectionId}/area`

Return the data values for the data area defined by the query parameters

> Body parameter

```json
{
  "coords": "string",
  "z": "string",
  "datetime": "string",
  "parameter-name": [
    "string"
  ],
  "crs": "string",
  "resolution-x": "string",
  "resolution-y": "string",
  "f": "string",
  "limit": 0
}
```

<h3 id="query-end-point-for-area-queries-of-collection-collectionid-defined-by-a-polygon-1-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|collectionId|path|string|true|none|
|body|body|object|false|none|
|» coords|body|string|true|Well Known Text Polygon definition|
|» z|body|string|false|none|
|» datetime|body|string|false|none|
|» parameter-name|body|[string]|false|none|
|» crs|body|string|false|none|
|» resolution-x|body|string|false|none|
|» resolution-y|body|string|false|none|
|» f|body|string|false|none|
|» limit|body|number|false|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="query-end-point-for-area-queries-of-collection-collectionid-defined-by-a-polygon-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="query-end-point-for-area-queries-of-collection-collectionid-defined-by-a-polygon-1-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Query end point for Cube queries of collection {collectionId} defined by a cube

<a id="opIdGetDataForCube"></a>

> Code samples

```bash
curl 'https://example.org/edr/collections/string/cube?bbox=0%2C0%2C0%2C0' \
  -H 'Accept: application/json'
```

`GET /collections/{collectionId}/cube`

Return the data values for the data Cube defined by the query parameters

<h3 id="query-end-point-for-cube-queries-of-collection-collectionid-defined-by-a-cube-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|bbox|query|[number]|true|Only features that have a geometry that intersects the bounding box are selected.<br>The bounding box is provided as four numbers:<br>* Lower left corner, coordinate axis 1<br>* Lower left corner, coordinate axis 2<br>* Upper right corner, coordinate axis 1<br>* Upper right corner, coordinate axis 2<br><br>For WGS 84 longitude/latitude the values are in most cases the sequence of<br>minimum longitude, minimum latitude, maximum longitude and maximum latitude.<br>However, in cases where the box spans the antimeridian the first value<br>(west-most box edge) is larger than the third value (east-most box edge).<br>If a feature has multiple spatial geometry properties, it is the decision of the<br>server whether only a single spatial geometry property is used to determine<br>the extent or all relevant geometries.|
|z|query|string|false|Define the vertical levels to return data from <br><br>The value will override any vertical values defined in the BBOX query parameter <br><br>A range to return data for all levels between and including 2 defined levels<br><br>i.e. z=minimum value/maximum value<br><br>for instance if all values between and including 10m and 100m<br><br>z=10/100<br><br>A list of height values can be specified<br>i.e. z=value1,value2,value3<br><br>for instance if values at 2m, 10m and 80m are required<br><br>z=2,10,80<br><br>An Arithmetic sequence using Recurring height intervals, the difference is the number of recurrences is defined at the start <br>and the amount to increment the height by is defined at the end<br><br>i.e. z=Rn/min height/height interval<br><br>so if the request was for 20 height levels 50m apart starting at 100m:<br><br>z=R20/100/50<br><br>When not specified data from all available heights SHOULD be returned<br>|
|datetime|query|string|false|Either a date-time or an interval, open or closed. Date and time expressions adhere to RFC 3339. Open intervals are expressed using double-dots.<br>Examples:<br>* A date-time: "2018-02-12T23:20:50Z" * A closed interval: "2018-02-12T00:00:00Z/2018-03-18T12:31:12Z" * Open intervals: "2018-02-12T00:00:00Z/.." or "../2018-03-18T12:31:12Z"<br>Only features that have a temporal property that intersects the value of `datetime` are selected.<br>If a feature has multiple temporal properties, it is the decision of the server whether only a single temporal property is used to determine the extent or all relevant temporal properties.|
|parameter-name|query|string|false|comma delimited list of parameters to retrieve data for.  Valid parameters are listed in the collections metadata|
|resolution-x|query|string|false|Defined if the user requires data at a different resolution from the native resolution of the data along the x-axis<br><br>This is a single value it denotes the number of intervals to retrieve data for along the x-axis<br>  <br>  i.e. resolution-x=10 <br>  <br>would retrieve 10 values along the x-axis from the minimum x coordinate to maximum x coordinate (i.e. a value at both the minimum x and maximum x coordinates and 8 values between).<br>|
|resolution-y|query|string|false|Defined if the user requires data at a different resolution from the native resolution of the data along the y-axis<br><br>This is a single value it denotes the number of intervals to retrieve data for along the y-axis<br>  <br>  i.e. resolution-y=10 <br>  <br>would retrieve 10 values along the y-axis from the minimum y coordinate to maximum y coordinate (i.e. a value at both the minimum y and maximum y coordinates and 8 values between).<br>|
|resolution-z|query|string|false|Defined if the user requires data at a different resolution from the native resolution of the data along the z-axis<br><br>This is a single value it denotes the number of intervals to retrieve data for along the z-axis<br>  <br>  i.e. resolution-z=10 <br>  <br>would retrieve 10 values along the z-axis from the minimum z coordinate to maximum z  coordinate (i.e. a value at both the minimum z and maximum z coordinates and 8 values between).<br>|
|crs|query|string|false|identifier (id) of the coordinate system to return data in list of valid crs identifiers for the chosen collection are defined in the metadata responses.  If not supplied the coordinate reference system will default to WGS84.|
|f|query|string|false|format to return the data response in|
|collectionId|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="query-end-point-for-cube-queries-of-collection-collectionid-defined-by-a-cube-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="query-end-point-for-cube-queries-of-collection-collectionid-defined-by-a-cube-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Query end point for Cube queries of collection {collectionId} defined by a cube

<a id="opIdPostDataForCube"></a>

> Code samples

```bash
curl https://example.org/edr/collections/string/cube \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "bbox": "string",
    "z": "string",
    "datetime": "string",
    "parameter-name": [
      "string"
    ],
    "crs": "string",
    "f": "string"
  }'
```

`POST /collections/{collectionId}/cube`

Return the data values for the data Cube defined by the query parameters

> Body parameter

```json
{
  "bbox": "string",
  "z": "string",
  "datetime": "string",
  "parameter-name": [
    "string"
  ],
  "crs": "string",
  "f": "string"
}
```

<h3 id="query-end-point-for-cube-queries-of-collection-collectionid-defined-by-a-cube-1-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|collectionId|path|string|true|none|
|body|body|object|false|none|
|» bbox|body|string|true|none|
|» z|body|string|false|none|
|» datetime|body|string|false|none|
|» parameter-name|body|[string]|false|none|
|» crs|body|string|false|none|
|» f|body|string|false|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="query-end-point-for-cube-queries-of-collection-collectionid-defined-by-a-cube-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="query-end-point-for-cube-queries-of-collection-collectionid-defined-by-a-cube-1-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Query end point for trajectory queries of collection {collectionId} defined by a wkt linestring and a iso8601 time period

<a id="opIdGetDataForTrajectory"></a>

> Code samples

```bash
curl 'https://example.org/edr/collections/string/trajectory?coords=string' \
  -H 'Accept: application/json'
```

`GET /collections/{collectionId}/trajectory`

Return the data values for the data Polygon defined by the query parameters

<h3 id="query-end-point-for-trajectory-queries-of-collection-collectionid-defined-by-a-wkt-linestring-and-a-iso8601-time-period-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|coords|query|string|true|Only data that has a geometry that intersects the area defined by the linestring<br>are selected. <br><br>The trajectory is defined using a Well Known Text string following <br><br>A 2D trajectory, on the surface of earth with no time or height dimensions: <br>    coords=LINESTRING(-2.87 51.14 , -2.98 51.36,-3.15 51.03 ,-3.48 50.74 ,-3.36 50.9 )<br><br>A 2D trajectory, on the surface of earth with all for the same time and no height dimension, time value defined in ISO8601 format by the `datetime` query parameter : <br>    coords=LINESTRING(-2.87 51.14 , -2.98 51.36 ,-3.15 51.03 ,-3.48 50.74 ,-3.36 50.9 )&time=2018-02-12T23:00:00Z <br>    <br>A 2D trajectory, on the surface of earth with no time value but at a fixed height level, height defined in the collection height units by the `z` query parameter : <br>    coords=LINESTRING(-2.87 51.14 , -2.98 51.36 ,-3.15 51.03 ,-3.48 50.74 ,-3.36 50.9 )&z=850 <br><br>A 2D trajectory, on the surface of earth with all for the same time and at a fixed height level, time value defined in ISO8601 format by the `datetime` query parameter and height defined in the collection height units by the `z` query parameter : <br>    coords=LINESTRING(-2.87 51.14 , -2.98 51.36 ,-3.15 51.03 ,-3.48 50.74 ,-3.36 50.9 )&time=2018-02-12T23:00:00Z&z=850 <br><br>A 3D trajectory, on the surface of the earth but over a time range with no height values:<br>coords=LINESTRINGM(-2.87 51.14  1560507000,-2.98 51.36  1560507600,-3.15 51.03  1560508200,-3.48 50.74  1560508500,-3.36 50.9  1560510240)<br><br>A 3D trajectory, on the surface of the earth but over a time range with a fixed height value, height defined in the collection height units by the `z` query parameter : <br>coords=LINESTRINGM(-2.87 51.14  1560507000,-2.98 51.36  1560507600,-3.15 51.03  1560508200,-3.48 50.74  1560508500,-3.36 50.9  1560510240)&z=200<br><br><br>A 3D trajectory, through a 3D volume with height or depth, but no defined time:<br>coords=LINESTRINGZ(-2.87 51.14  0.1,-2.98 51.36  0.2,-3.15 51.03  0.3,-3.48 50.74  0.4,-3.36 50.9  0.5)<br><br>A 3D trajectory, through a 3D volume with height or depth, but a fixed time time value defined in ISO8601 format by the `datetime` query parameter:<br>coords=LINESTRINGZ(-2.87 51.14  0.1,-2.98 51.36  0.2,-3.15 51.03  0.3,-3.48 50.74  0.4,-3.36 50.9  0.5)&time=2018-02-12T23:00:00Z<br><br>A 4D trajectory, through a 3D volume but over a time range:<br>coords=LINESTRINGZM(-2.87 51.14 0.1 1560507000,-2.98 51.36 0.2 1560507600,-3.15 51.03 0.3 1560508200, -3.48 50.74 0.4 1560508500, -3.36 50.9 0.5 1560510240)<br>(using either the `time` or `z` parameters with a 4D trajectory wil generate an error response)<br><br>where Z in `LINESTRINGZ` and `LINESTRINGZM` refers to the height value.  <br>`If the specified CRS does not define the height units, the heights units will default to metres above mean sea level`<br><br>and the M in `LINESTRINGM` and `LINESTRINGZM` refers to the number of seconds that have elapsed since the Unix epoch, that is the time 00:00:00 UTC on 1 January 1970. See<br>https://en.wikipedia.org/wiki/Unix_time|
|z|query|string|false|Define the vertical level to return data from <br>i.e. z=level<br><br>for instance if the 850hPa pressure level is being queried<br><br>z=850<br><br>or a range to return data for all levels between and including 2 defined levels<br>i.e. z=minimum value/maximum value<br><br>for instance if all values between and including 10m and 100m<br><br>z=10/100<br><br>finally a list of height values can be specified<br>i.e. z=value1,value2,value3<br><br>for instance if values at 2m, 10m and 80m are required<br><br>z=2,10,80<br><br>An Arithmetic sequence using Recurring height intervals, the difference is the number of recurrences is defined at the start <br>and the amount to increment the height by is defined at the end<br><br>i.e. z=Rn/min height/height interval<br><br>so if the request was for 20 height levels 50m apart starting at 100m:<br><br>z=R20/100/50<br><br>When not specified data from all available heights SHOULD be returned<br>|
|datetime|query|string|false|Either a date-time or an interval, open or closed. Date and time expressions adhere to RFC 3339. Open intervals are expressed using double-dots.<br>Examples:<br>* A date-time: "2018-02-12T23:20:50Z" * A closed interval: "2018-02-12T00:00:00Z/2018-03-18T12:31:12Z" * Open intervals: "2018-02-12T00:00:00Z/.." or "../2018-03-18T12:31:12Z"<br>Only features that have a temporal property that intersects the value of `datetime` are selected.<br>If a feature has multiple temporal properties, it is the decision of the server whether only a single temporal property is used to determine the extent or all relevant temporal properties.|
|parameter-name|query|string|false|comma delimited list of parameters to retrieve data for.  Valid parameters are listed in the collections metadata|
|crs|query|string|false|identifier (id) of the coordinate system to return data in list of valid crs identifiers for the chosen collection are defined in the metadata responses.  If not supplied the coordinate reference system will default to WGS84.|
|f|query|string|false|format to return the data response in|
|collectionId|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="query-end-point-for-trajectory-queries-of-collection-collectionid-defined-by-a-wkt-linestring-and-a-iso8601-time-period-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="query-end-point-for-trajectory-queries-of-collection-collectionid-defined-by-a-wkt-linestring-and-a-iso8601-time-period-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Query end point for trajectory queries of collection {collectionId} defined by a wkt linestring and a iso8601 time period

<a id="opIdPostDataForTrajectory"></a>

> Code samples

```bash
curl https://example.org/edr/collections/string/trajectory \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "coords": "string",
    "z": "string",
    "datetime": "string",
    "parameter-name": [
      "string"
    ],
    "crs": "string",
    "f": "string"
  }'
```

`POST /collections/{collectionId}/trajectory`

Return the data values for the data Polygon defined by the query parameters

> Body parameter

```json
{
  "coords": "string",
  "z": "string",
  "datetime": "string",
  "parameter-name": [
    "string"
  ],
  "crs": "string",
  "f": "string"
}
```

<h3 id="query-end-point-for-trajectory-queries-of-collection-collectionid-defined-by-a-wkt-linestring-and-a-iso8601-time-period-1-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|collectionId|path|string|true|none|
|body|body|object|false|none|
|» coords|body|string|true|Well Known Text LineString definition|
|» z|body|string|false|none|
|» datetime|body|string|false|none|
|» parameter-name|body|[string]|false|none|
|» crs|body|string|false|none|
|» f|body|string|false|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="query-end-point-for-trajectory-queries-of-collection-collectionid-defined-by-a-wkt-linestring-and-a-iso8601-time-period-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="query-end-point-for-trajectory-queries-of-collection-collectionid-defined-by-a-wkt-linestring-and-a-iso8601-time-period-1-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Query end point for Corridor queries of collection {collectionId} defined by a polygon

<a id="opIdGetDataForCorridor"></a>

> Code samples

```bash
curl 'https://example.org/edr/collections/string/corridor?coords=string&corridor-width=string&width-units=KM&corridor-height=string&height-units=KM' \
  -H 'Accept: application/json'
```

`GET /collections/{collectionId}/corridor`

Return the data values for the Corridor defined by the query parameters

<h3 id="query-end-point-for-corridor-queries-of-collection-collectionid-defined-by-a-polygon-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|coords|query|string|true|Only data that has a geometry that intersects the area defined by the linestring<br>are selected. <br><br>The trajectory is defined using a Well Known Text string following <br><br>A 2D trajectory, on the surface of earth with no time or height dimensions: <br>    coords=LINESTRING(-2.87 51.14 , -2.98 51.36,-3.15 51.03 ,-3.48 50.74 ,-3.36 50.9 )<br><br>A 2D trajectory, on the surface of earth with all for the same time and no height dimension, time value defined in ISO8601 format by the `datetime` query parameter : <br>    coords=LINESTRING(-2.87 51.14 , -2.98 51.36 ,-3.15 51.03 ,-3.48 50.74 ,-3.36 50.9 )&time=2018-02-12T23:00:00Z <br>    <br>A 2D trajectory, on the surface of earth with no time value but at a fixed height level, height defined in the collection height units by the `z` query parameter : <br>    coords=LINESTRING(-2.87 51.14 , -2.98 51.36 ,-3.15 51.03 ,-3.48 50.74 ,-3.36 50.9 )&z=850 <br><br>A 2D trajectory, on the surface of earth with all for the same time and at a fixed height level, time value defined in ISO8601 format by the `datetime` query parameter and height defined in the collection height units by the `z` query parameter : <br>    coords=LINESTRING(-2.87 51.14 , -2.98 51.36 ,-3.15 51.03 ,-3.48 50.74 ,-3.36 50.9 )&time=2018-02-12T23:00:00Z&z=850 <br><br>A 3D trajectory, on the surface of the earth but over a time range with no height values:<br>coords=LINESTRINGM(-2.87 51.14  1560507000,-2.98 51.36  1560507600,-3.15 51.03  1560508200,-3.48 50.74  1560508500,-3.36 50.9  1560510240)<br><br>A 3D trajectory, on the surface of the earth but over a time range with a fixed height value, height defined in the collection height units by the `z` query parameter : <br>coords=LINESTRINGM(-2.87 51.14  1560507000,-2.98 51.36  1560507600,-3.15 51.03  1560508200,-3.48 50.74  1560508500,-3.36 50.9  1560510240)&z=200<br><br><br>A 3D trajectory, through a 3D volume with height or depth, but no defined time:<br>coords=LINESTRINGZ(-2.87 51.14  0.1,-2.98 51.36  0.2,-3.15 51.03  0.3,-3.48 50.74  0.4,-3.36 50.9  0.5)<br><br>A 3D trajectory, through a 3D volume with height or depth, but a fixed time time value defined in ISO8601 format by the `datetime` query parameter:<br>coords=LINESTRINGZ(-2.87 51.14  0.1,-2.98 51.36  0.2,-3.15 51.03  0.3,-3.48 50.74  0.4,-3.36 50.9  0.5)&time=2018-02-12T23:00:00Z<br><br>A 4D trajectory, through a 3D volume but over a time range:<br>coords=LINESTRINGZM(-2.87 51.14 0.1 1560507000,-2.98 51.36 0.2 1560507600,-3.15 51.03 0.3 1560508200, -3.48 50.74 0.4 1560508500, -3.36 50.9 0.5 1560510240)<br>(using either the `time` or `z` parameters with a 4D trajectory wil generate an error response)<br><br>where Z in `LINESTRINGZ` and `LINESTRINGZM` refers to the height value.  <br>`If the specified CRS does not define the height units, the heights units will default to metres above mean sea level`<br><br>and the M in `LINESTRINGM` and `LINESTRINGZM` refers to the number of seconds that have elapsed since the Unix epoch, that is the time 00:00:00 UTC on 1 January 1970. See<br>https://en.wikipedia.org/wiki/Unix_time|
|z|query|string|false|Define the vertical level to return data from <br>i.e. z=level<br><br>for instance if the 850hPa pressure level is being queried<br><br>z=850<br><br>or a range to return data for all levels between and including 2 defined levels<br>i.e. z=minimum value/maximum value<br><br>for instance if all values between and including 10m and 100m<br><br>z=10/100<br><br>finally a list of height values can be specified<br>i.e. z=value1,value2,value3<br><br>for instance if values at 2m, 10m and 80m are required<br><br>z=2,10,80<br><br>An Arithmetic sequence using Recurring height intervals, the difference is the number of recurrences is defined at the start <br>and the amount to increment the height by is defined at the end<br><br>i.e. z=Rn/min height/height interval<br><br>so if the request was for 20 height levels 50m apart starting at 100m:<br><br>z=R20/100/50<br><br>When not specified data from all available heights SHOULD be returned<br>|
|datetime|query|string|false|Either a date-time or an interval, open or closed. Date and time expressions adhere to RFC 3339. Open intervals are expressed using double-dots.<br>Examples:<br>* A date-time: "2018-02-12T23:20:50Z" * A closed interval: "2018-02-12T00:00:00Z/2018-03-18T12:31:12Z" * Open intervals: "2018-02-12T00:00:00Z/.." or "../2018-03-18T12:31:12Z"<br>Only features that have a temporal property that intersects the value of `datetime` are selected.<br>If a feature has multiple temporal properties, it is the decision of the server whether only a single temporal property is used to determine the extent or all relevant temporal properties.|
|parameter-name|query|string|false|comma delimited list of parameters to retrieve data for.  Valid parameters are listed in the collections metadata|
|corridor-width|query|string|true|width of the corridor<br><br>The width value represents the whole width of the corridor where<br>the trajectory supplied in the `coords` query parameter is the centre<br>point of the corridor<br><br>`corridor-width={width}`<br><br>e.g.  corridor-width=100<br><br>Would be a request for a corridor 100 units wide with the coords parameter values being the centre point of the requested corridor, <br>the request would be for data values 50 units either side of the trajectory coordinates defined in the coords parameter. <br><br>The width units supported by the collection will be provided in the API metadata responses<br>|
|width-units|query|string|true|Distance units for the corridor-width parameter|
|corridor-height|query|string|true|height of the corridor<br><br>The height value represents the whole height of the corridor where<br>the trajectory supplied in the `coords` query parameter is the centre<br>point of the corridor<br><br>`corridor-height={height}`<br><br>e.g.  corridor-height=100<br><br>Would be a request for a corridor 100 units high with the coords parameter values being the centre point of the requested corridor, <br>the request would be for data values 50 units either side of the trajectory coordinates defined in the coords parameter. <br><br>The height units supported by the collection will be provided in the API metadata responses<br>|
|height-units|query|string|true|Distance units for the corridor-height parameter|
|resolution-x|query|string|false|Defined if the user requires data at a different resolution from the native resolution of the data along the x-axis<br><br>This is a single value it denotes the number of intervals to retrieve data for along the x-axis<br>  <br>  i.e. resolution-x=10 <br>  <br>would retrieve 10 values along the x-axis from the minimum x coordinate to maximum x coordinate (i.e. a value at both the minimum x and maximum x coordinates and 8 values between).<br>|
|resolution-y|query|string|false|Defined if the user requires data at a different resolution from the native resolution of the data along the y-axis<br><br>This is a single value it denotes the number of intervals to retrieve data for along the y-axis<br>  <br>  i.e. resolution-y=10 <br>  <br>would retrieve 10 values along the y-axis from the minimum y coordinate to maximum y coordinate (i.e. a value at both the minimum y and maximum y coordinates and 8 values between).<br>|
|crs|query|string|false|identifier (id) of the coordinate system to return data in list of valid crs identifiers for the chosen collection are defined in the metadata responses.  If not supplied the coordinate reference system will default to WGS84.|
|f|query|string|false|format to return the data response in|
|collectionId|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="query-end-point-for-corridor-queries-of-collection-collectionid-defined-by-a-polygon-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="query-end-point-for-corridor-queries-of-collection-collectionid-defined-by-a-polygon-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Query end point for Corridor queries of collection {collectionId} defined by a polygon

<a id="opIdPostDataForCorridor"></a>

> Code samples

```bash
curl https://example.org/edr/collections/string/corridor \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "coords": "string",
    "z": "string",
    "datetime": "string",
    "parameter-name": [
      "string"
    ],
    "corridor-width": "string",
    "width-units": "string",
    "corridor-height": "string",
    "height-units": "string",
    "resolution-x": "string",
    "resolution-y": "string",
    "crs": "string",
    "f": "string"
  }'
```

`POST /collections/{collectionId}/corridor`

Return the data values for the Corridor defined by the query parameters

> Body parameter

```json
{
  "coords": "string",
  "z": "string",
  "datetime": "string",
  "parameter-name": [
    "string"
  ],
  "corridor-width": "string",
  "width-units": "string",
  "corridor-height": "string",
  "height-units": "string",
  "resolution-x": "string",
  "resolution-y": "string",
  "crs": "string",
  "f": "string"
}
```

<h3 id="query-end-point-for-corridor-queries-of-collection-collectionid-defined-by-a-polygon-1-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|collectionId|path|string|true|none|
|body|body|object|false|none|
|» coords|body|string|true|Well Known Text LineString definition|
|» z|body|string|false|none|
|» datetime|body|string|false|none|
|» parameter-name|body|[string]|false|none|
|» corridor-width|body|string|true|none|
|» width-units|body|string|true|none|
|» corridor-height|body|string|true|none|
|» height-units|body|string|true|none|
|» resolution-x|body|string|false|none|
|» resolution-y|body|string|false|none|
|» crs|body|string|false|none|
|» f|body|string|false|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="query-end-point-for-corridor-queries-of-collection-collectionid-defined-by-a-polygon-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="query-end-point-for-corridor-queries-of-collection-collectionid-defined-by-a-polygon-1-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## List available items

<a id="opIdListDataItems"></a>

> Code samples

```bash
curl https://example.org/edr/collections/string/items \
  -H 'Accept: application/json'
```

`GET /collections/{collectionId}/items`

List the items available in the collection accessible via a unique identifier

<h3 id="list-available-items-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|bbox|query|[number]|false|Only features that have a geometry that intersects the bounding box are selected.<br>The bounding box is provided as four or six numbers, depending on whether the<br>coordinate reference system includes a vertical axis (height or depth):<br>* Lower left corner, coordinate axis 1<br>* Lower left corner, coordinate axis 2<br>* Minimum value, coordinate axis 3 (optional)<br>* Upper right corner, coordinate axis 1<br>* Upper right corner, coordinate axis 2<br>* Maximum value, coordinate axis 3 (optional)<br>The coordinate reference system of the values is WGS 84 longitude/latitude<br>(https://www.opengis.net/def/crs/OGC/1.3/CRS84) unless a different coordinate<br>reference system is specified in the parameter `bbox-crs`.<br>For WGS 84 longitude/latitude the values are in most cases the sequence of<br>minimum longitude, minimum latitude, maximum longitude and maximum latitude.<br>However, in cases where the box spans the antimeridian the first value<br>(west-most box edge) is larger than the third value (east-most box edge).<br>If the vertical axis is included, the third and the sixth number are the<br>bottom and the top of the 3-dimensional bounding box.<br>If a feature has multiple spatial geometry properties, it is the decision of the<br>server whether only a single spatial geometry property is used to determine<br>the extent or all relevant geometries.|
|datetime|query|string|false|Either a date-time or an interval, open or closed. Date and time expressions adhere to RFC 3339. Open intervals are expressed using double-dots.<br>Examples:<br>* A date-time: "2018-02-12T23:20:50Z" * A closed interval: "2018-02-12T00:00:00Z/2018-03-18T12:31:12Z" * Open intervals: "2018-02-12T00:00:00Z/.." or "../2018-03-18T12:31:12Z"<br>Only features that have a temporal property that intersects the value of `datetime` are selected.<br>If a feature has multiple temporal properties, it is the decision of the server whether only a single temporal property is used to determine the extent or all relevant temporal properties.|
|limit|query|number|false|Defines the maximum number of features to return in a request|
|collectionId|path|string|true|none|

> Example responses

> 200 Response

```json
"string"
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="list-available-items-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|List of pre-existing items available for retrieval|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="list-available-items-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## List available items

<a id="opIdPostListDataItems"></a>

> Code samples

```bash
curl https://example.org/edr/collections/string/items \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "bbox": "string",
    "datetime": "string"
  }'
```

`POST /collections/{collectionId}/items`

List the items available in the collection accessible via a unique identifier

> Body parameter

```json
{
  "bbox": "string",
  "datetime": "string"
}
```

<h3 id="list-available-items-1-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|collectionId|path|string|true|none|
|body|body|object|false|none|
|» bbox|body|string|true|none|
|» datetime|body|string|false|none|

> Example responses

> 200 Response

```json
"string"
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="list-available-items-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|List of pre-existing items available for retrieval|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="list-available-items-1-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Return item {itemId} from collection {collectionId}

<a id="opIdGetDataForItem"></a>

> Code samples

```bash
curl https://example.org/edr/collections/string/items/string \
  -H 'Accept: application/json'
```

`GET /collections/{collectionId}/items/{itemId}`

Query end point to retrieve data from collection {collectionId} using a unique identifier

<h3 id="return-item-itemid-from-collection-collectionid-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|itemId|path|string|true|Retrieve data from the collection using a unique identifier.|
|collectionId|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="return-item-itemid-from-collection-collectionid-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="return-item-itemid-from-collection-collectionid-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Return item {itemId} from collection {collectionId}

<a id="opIdPostDataForItem"></a>

> Code samples

```bash
curl https://example.org/edr/collections/string/items/string \
  -X POST \
  -H 'Accept: application/json'
```

`POST /collections/{collectionId}/items/{itemId}`

Query end point to retrieve data from collection {collectionId} using a unique identifier

<h3 id="return-item-itemid-from-collection-collectionid-1-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|itemId|path|string|true|Retrieve data from the collection using a unique identifier.|
|collectionId|path|string|true|none|
|itemId|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="return-item-itemid-from-collection-collectionid-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="return-item-itemid-from-collection-collectionid-1-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## List available location identifers for the collection

<a id="opIdListCollectionDataLocations"></a>

> Code samples

```bash
curl https://example.org/edr/collections/string/locations \
  -H 'Accept: application/json'
```

`GET /collections/{collectionId}/locations`

List the locations available for the collection

<h3 id="list-available-location-identifers-for-the-collection-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|bbox|query|[number]|false|Only features that have a geometry that intersects the bounding box are selected.<br>The bounding box is provided as four or six numbers, depending on whether the<br>coordinate reference system includes a vertical axis (height or depth):<br>* Lower left corner, coordinate axis 1<br>* Lower left corner, coordinate axis 2<br>* Minimum value, coordinate axis 3 (optional)<br>* Upper right corner, coordinate axis 1<br>* Upper right corner, coordinate axis 2<br>* Maximum value, coordinate axis 3 (optional)<br>The coordinate reference system of the values is WGS 84 longitude/latitude<br>(https://www.opengis.net/def/crs/OGC/1.3/CRS84) unless a different coordinate<br>reference system is specified in the parameter `bbox-crs`.<br>For WGS 84 longitude/latitude the values are in most cases the sequence of<br>minimum longitude, minimum latitude, maximum longitude and maximum latitude.<br>However, in cases where the box spans the antimeridian the first value<br>(west-most box edge) is larger than the third value (east-most box edge).<br>If the vertical axis is included, the third and the sixth number are the<br>bottom and the top of the 3-dimensional bounding box.<br>If a feature has multiple spatial geometry properties, it is the decision of the<br>server whether only a single spatial geometry property is used to determine<br>the extent or all relevant geometries.|
|datetime|query|string|false|Either a date-time or an interval, open or closed. Date and time expressions adhere to RFC 3339. Open intervals are expressed using double-dots.<br>Examples:<br>* A date-time: "2018-02-12T23:20:50Z" * A closed interval: "2018-02-12T00:00:00Z/2018-03-18T12:31:12Z" * Open intervals: "2018-02-12T00:00:00Z/.." or "../2018-03-18T12:31:12Z"<br>Only features that have a temporal property that intersects the value of `datetime` are selected.<br>If a feature has multiple temporal properties, it is the decision of the server whether only a single temporal property is used to determine the extent or all relevant temporal properties.|
|limit|query|number|false|Defines the maximum number of features to return in a request|
|collectionId|path|string|true|none|

> Example responses

> 200 Response

```json
"string"
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="list-available-location-identifers-for-the-collection-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|List of pre-existing items available for retrieval|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="list-available-location-identifers-for-the-collection-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## List available location identifers for the collection

<a id="opIdPostListCollectionDataLocations"></a>

> Code samples

```bash
curl https://example.org/edr/collections/string/locations \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "bbox": "string",
    "datetime": "string",
    "limit": 0
  }'
```

`POST /collections/{collectionId}/locations`

List the locations available for the collection

> Body parameter

```json
{
  "bbox": "string",
  "datetime": "string",
  "limit": 0
}
```

<h3 id="list-available-location-identifers-for-the-collection-1-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|collectionId|path|string|true|none|
|body|body|object|false|none|
|» bbox|body|string|false|none|
|» datetime|body|string|false|none|
|» limit|body|number|false|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="list-available-location-identifers-for-the-collection-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="list-available-location-identifers-for-the-collection-1-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Query end point for queries of collection {collectionId} defined by a location id

<a id="opIdGetCollectionDataForLocation"></a>

> Code samples

```bash
curl https://example.org/edr/collections/string/locations/string \
  -H 'Accept: application/json'
```

`GET /collections/{collectionId}/locations/{locationId}`

Return data the for the location defined by locid

<h3 id="query-end-point-for-queries-of-collection-collectionid-defined-by-a-location-id-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|locationId|path|string|true|Comma delimited list of location identifiers (i.e. EGLL or EGLL,YBBN,CYOW or London,Brisbane)|
|datetime|query|string|false|Either a date-time or an interval, open or closed. Date and time expressions adhere to RFC 3339. Open intervals are expressed using double-dots.<br>Examples:<br>* A date-time: "2018-02-12T23:20:50Z" * A closed interval: "2018-02-12T00:00:00Z/2018-03-18T12:31:12Z" * Open intervals: "2018-02-12T00:00:00Z/.." or "../2018-03-18T12:31:12Z"<br>Only features that have a temporal property that intersects the value of `datetime` are selected.<br>If a feature has multiple temporal properties, it is the decision of the server whether only a single temporal property is used to determine the extent or all relevant temporal properties.|
|parameter-name|query|string|false|comma delimited list of parameters to retrieve data for.  Valid parameters are listed in the collections metadata|
|crs|query|string|false|identifier (id) of the coordinate system to return data in list of valid crs identifiers for the chosen collection are defined in the metadata responses.  If not supplied the coordinate reference system will default to WGS84.|
|f|query|string|false|format to return the data response in|
|limit|query|number|false|Defines the maximum number of features to return in a request|
|collectionId|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="query-end-point-for-queries-of-collection-collectionid-defined-by-a-location-id-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="query-end-point-for-queries-of-collection-collectionid-defined-by-a-location-id-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Query end point for queries of collection {collectionId} defined by a location id

<a id="opIdPostCollectionDataForLocation"></a>

> Code samples

```bash
curl https://example.org/edr/collections/string/locations/string \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "datetime": "string",
    "parameter-name": [
      "string"
    ],
    "crs": "string",
    "f": "string",
    "limit": 0
  }'
```

`POST /collections/{collectionId}/locations/{locationId}`

Return data the for the location defined by locid

> Body parameter

```json
{
  "datetime": "string",
  "parameter-name": [
    "string"
  ],
  "crs": "string",
  "f": "string",
  "limit": 0
}
```

<h3 id="query-end-point-for-queries-of-collection-collectionid-defined-by-a-location-id-1-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|locationId|path|string|true|Comma delimited list of location identifiers (i.e. EGLL or EGLL,YBBN,CYOW or London,Brisbane)|
|collectionId|path|string|true|none|
|locationId|path|string|true|none|
|body|body|object|false|none|
|» datetime|body|string|false|none|
|» parameter-name|body|[string]|false|none|
|» crs|body|string|false|none|
|» f|body|string|false|none|
|» limit|body|number|false|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="query-end-point-for-queries-of-collection-collectionid-defined-by-a-location-id-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="query-end-point-for-queries-of-collection-collectionid-defined-by-a-location-id-1-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

<h1 id="ogc-api---environmental-data-retrieval-standard-instance-data-queries">Instance data queries</h1>

Data queries available on instances of the collection.

## Query end point for position queries of instance {instanceId} of collection {collectionId}

<a id="opIdGetInstanceDataForPoint"></a>

> Code samples

```bash
curl 'https://example.org/edr/collections/string/instances/string/position?coords=string' \
  -H 'Accept: application/json'
```

`GET /collections/{collectionId}/instances/{instanceId}/position`

Query end point for position queries

<h3 id="query-end-point-for-position-queries-of-instance-instanceid-of-collection-collectionid-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|instanceId|path|string|true|Identifier (id) of a specific instance of a collection|
|coords|query|string|true|location(s) to return data for, the coordinates are defined by a Well Known Text<br>(wkt) string. to retrieve a single location :<br><br>POINT(x y) i.e. POINT(0 51.48) for Greenwich, London<br><br>And for a list of locations<br><br>MULTIPOINT((x y),(x1 y1),(x2 y2),(x3 y3))<br><br>i.e.<br>MULTIPOINT((38.9 -77),(48.85 2.35),(39.92 116.38),(-35.29 149.1),(51.5 -0.1))<br><br>see https://portal.ogc.org/files/?artifact_id=25355 and <br>https://en.wikipedia.org/wiki/Well-known_text_representation_of_geometry<br><br>the coordinate values will depend on the CRS parameter, if this is not defined<br>the values will be assumed to WGS84 values (i.e x=longitude and y=latitude)<br>|
|z|query|string|false|Define the vertical level to return data from <br>i.e. z=level<br><br>for instance if the 850hPa pressure level is being queried<br><br>z=850<br><br>or a range to return data for all levels between and including 2 defined levels<br>i.e. z=minimum value/maximum value<br><br>for instance if all values between and including 10m and 100m<br><br>z=10/100<br><br>finally a list of height values can be specified<br>i.e. z=value1,value2,value3<br><br>for instance if values at 2m, 10m and 80m are required<br><br>z=2,10,80<br><br>An Arithmetic sequence using Recurring height intervals, the difference is the number of recurrences is defined at the start <br>and the amount to increment the height by is defined at the end<br><br>i.e. z=Rn/min height/height interval<br><br>so if the request was for 20 height levels 50m apart starting at 100m:<br><br>z=R20/100/50<br><br>When not specified data from all available heights SHOULD be returned<br>|
|datetime|query|string|false|Either a date-time or an interval, open or closed. Date and time expressions adhere to RFC 3339. Open intervals are expressed using double-dots.<br>Examples:<br>* A date-time: "2018-02-12T23:20:50Z" * A closed interval: "2018-02-12T00:00:00Z/2018-03-18T12:31:12Z" * Open intervals: "2018-02-12T00:00:00Z/.." or "../2018-03-18T12:31:12Z"<br>Only features that have a temporal property that intersects the value of `datetime` are selected.<br>If a feature has multiple temporal properties, it is the decision of the server whether only a single temporal property is used to determine the extent or all relevant temporal properties.|
|parameter-name|query|string|false|comma delimited list of parameters to retrieve data for.  Valid parameters are listed in the collections metadata|
|crs|query|string|false|identifier (id) of the coordinate system to return data in list of valid crs identifiers for the chosen collection are defined in the metadata responses.  If not supplied the coordinate reference system will default to WGS84.|
|f|query|string|false|format to return the data response in|
|limit|query|number|false|Defines the maximum number of features to return in a request|
|collectionId|path|string|true|none|
|instanceId|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="query-end-point-for-position-queries-of-instance-instanceid-of-collection-collectionid-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="query-end-point-for-position-queries-of-instance-instanceid-of-collection-collectionid-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Query end point for position queries of instance {instanceId} of collection {collectionId}

<a id="opIdPostInstanceDataForPoint"></a>

> Code samples

```bash
curl https://example.org/edr/collections/string/instances/string/position \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "coords": "string",
    "z": "string",
    "datetime": "string",
    "parameter-name": [
      "string"
    ],
    "crs": "string",
    "f": "string",
    "limit": 0
  }'
```

`POST /collections/{collectionId}/instances/{instanceId}/position`

Query end point for position queries

> Body parameter

```json
{
  "coords": "string",
  "z": "string",
  "datetime": "string",
  "parameter-name": [
    "string"
  ],
  "crs": "string",
  "f": "string",
  "limit": 0
}
```

<h3 id="query-end-point-for-position-queries-of-instance-instanceid-of-collection-collectionid-1-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|instanceId|path|string|true|Identifier (id) of a specific instance of a collection|
|collectionId|path|string|true|none|
|instanceId|path|string|true|none|
|body|body|object|false|none|
|» coords|body|string|true|Well Known Text Point definition|
|» z|body|string|false|none|
|» datetime|body|string|false|none|
|» parameter-name|body|[string]|false|none|
|» crs|body|string|false|none|
|» f|body|string|false|none|
|» limit|body|number|false|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="query-end-point-for-position-queries-of-instance-instanceid-of-collection-collectionid-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="query-end-point-for-position-queries-of-instance-instanceid-of-collection-collectionid-1-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Query end point to return data within defined radius of a point for an instance {instanceId} of collection {collectionId}

<a id="opIdGetInstanceDataForRadius"></a>

> Code samples

```bash
curl 'https://example.org/edr/collections/string/instances/string/radius?coords=string&within=10&within-units=KM' \
  -H 'Accept: application/json'
```

`GET /collections/{collectionId}/instances/{instanceId}/radius`

Query end point to return all data within a defined radius of the defined point location queries

<h3 id="query-end-point-to-return-data-within-defined-radius-of-a-point-for-an-instance-instanceid-of-collection-collectionid-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|instanceId|path|string|true|Identifier (id) of a specific instance of a collection|
|coords|query|string|true|location(s) to return data for, the coordinates are defined by a Well Known Text<br>(wkt) string. to retrieve a single location :<br><br>POINT(x y) i.e. POINT(0 51.48) for Greenwich, London<br><br>see https://portal.ogc.org/files/?artifact_id=25355 and <br>https://en.wikipedia.org/wiki/Well-known_text_representation_of_geometry<br><br>the coordinate values will depend on the CRS parameter, if this is not defined<br>the values will be assumed to WGS84 values (i.e x=longitude and y=latitude)<br>|
|z|query|string|false|Define the vertical level to return data from <br>i.e. z=level<br><br>for instance if the 850hPa pressure level is being queried<br><br>z=850<br><br>or a range to return data for all levels between and including 2 defined levels<br>i.e. z=minimum value/maximum value<br><br>for instance if all values between and including 10m and 100m<br><br>z=10/100<br><br>finally a list of height values can be specified<br>i.e. z=value1,value2,value3<br><br>for instance if values at 2m, 10m and 80m are required<br><br>z=2,10,80<br><br>An Arithmetic sequence using Recurring height intervals, the difference is the number of recurrences is defined at the start <br>and the amount to increment the height by is defined at the end<br><br>i.e. z=Rn/min height/height interval<br><br>so if the request was for 20 height levels 50m apart starting at 100m:<br><br>z=R20/100/50<br><br>When not specified data from all available heights SHOULD be returned<br>|
|datetime|query|string|false|Either a date-time or an interval, open or closed. Date and time expressions adhere to RFC 3339. Open intervals are expressed using double-dots.<br>Examples:<br>* A date-time: "2018-02-12T23:20:50Z" * A closed interval: "2018-02-12T00:00:00Z/2018-03-18T12:31:12Z" * Open intervals: "2018-02-12T00:00:00Z/.." or "../2018-03-18T12:31:12Z"<br>Only features that have a temporal property that intersects the value of `datetime` are selected.<br>If a feature has multiple temporal properties, it is the decision of the server whether only a single temporal property is used to determine the extent or all relevant temporal properties.|
|within|query|number|true|Defines radius of area around defined coordinates to include in the data selection|
|within-units|query|string|true|Distance units for the within parameter|
|parameter-name|query|string|false|comma delimited list of parameters to retrieve data for.  Valid parameters are listed in the collections metadata|
|crs|query|string|false|identifier (id) of the coordinate system to return data in list of valid crs identifiers for the chosen collection are defined in the metadata responses.  If not supplied the coordinate reference system will default to WGS84.|
|f|query|string|false|format to return the data response in|
|limit|query|number|false|Defines the maximum number of features to return in a request|
|collectionId|path|string|true|none|
|instanceId|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="query-end-point-to-return-data-within-defined-radius-of-a-point-for-an-instance-instanceid-of-collection-collectionid-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="query-end-point-to-return-data-within-defined-radius-of-a-point-for-an-instance-instanceid-of-collection-collectionid-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Query end point to return data within defined radius of a point for an instance {instanceId} of collection {collectionId}

<a id="opIdPostInstanceDataForRadius"></a>

> Code samples

```bash
curl https://example.org/edr/collections/string/instances/string/radius \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "coords": "string",
    "within": 0,
    "within-units": "string",
    "z": "string",
    "datetime": "string",
    "parameter-name": [
      "string"
    ],
    "crs": "string",
    "f": "string",
    "limit": 0
  }'
```

`POST /collections/{collectionId}/instances/{instanceId}/radius`

Query end point to return all data within a defined radius of the defined point location queries

> Body parameter

```json
{
  "coords": "string",
  "within": 0,
  "within-units": "string",
  "z": "string",
  "datetime": "string",
  "parameter-name": [
    "string"
  ],
  "crs": "string",
  "f": "string",
  "limit": 0
}
```

<h3 id="query-end-point-to-return-data-within-defined-radius-of-a-point-for-an-instance-instanceid-of-collection-collectionid-1-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|instanceId|path|string|true|Identifier (id) of a specific instance of a collection|
|collectionId|path|string|true|none|
|instanceId|path|string|true|none|
|body|body|object|false|none|
|» coords|body|string|true|Well Known Text Point definition|
|» within|body|number|true|none|
|» within-units|body|string|true|none|
|» z|body|string|false|none|
|» datetime|body|string|false|none|
|» parameter-name|body|[string]|false|none|
|» crs|body|string|false|none|
|» f|body|string|false|none|
|» limit|body|number|false|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="query-end-point-to-return-data-within-defined-radius-of-a-point-for-an-instance-instanceid-of-collection-collectionid-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="query-end-point-to-return-data-within-defined-radius-of-a-point-for-an-instance-instanceid-of-collection-collectionid-1-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Query end point for area queries of instance {instanceId} of collection {collectionId} defined by a polygon

<a id="opIdGetInstanceDataForArea"></a>

> Code samples

```bash
curl 'https://example.org/edr/collections/string/instances/string/area?coords=string' \
  -H 'Accept: application/json'
```

`GET /collections/{collectionId}/instances/{instanceId}/area`

Return the data values for the data area defined by the query parameters

<h3 id="query-end-point-for-area-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-polygon-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|instanceId|path|string|true|Identifier (id) of a specific instance of a collection|
|coords|query|string|true|Only data that has a geometry that intersects the area defined by the polygon<br>are selected. <br><br>The polygon is defined using a Well Known Text string following <br><br>coords=POLYGON((x y,x1 y1,x2 y2,...,xn yn x y))<br><br>which are values in the coordinate system defined by the crs query parameter <br>(if crs is not defined the values will be assumed to be WGS84 longitude/latitude coordinates).  <br><br>For instance a polygon that roughly describes an area that contains <br>South West England in WGS84 would look like: <br><br>coords=POLYGON((-6.1 50.3,-4.35 51.4,-2.6 51.6,-2.8 50.6,-5.3 49.9,-6.1,50.3))<br><br>see https://portal.ogc.org/files/?artifact_id=25355 and <br>https://en.wikipedia.org/wiki/Well-known_text_representation_of_geometry<br><br>The coords parameter will only support 2D POLYGON definitions|
|z|query|string|false|Define the vertical level to return data from <br>i.e. z=level<br><br>for instance if the 850hPa pressure level is being queried<br><br>z=850<br><br>or a range to return data for all levels between and including 2 defined levels<br>i.e. z=minimum value/maximum value<br><br>for instance if all values between and including 10m and 100m<br><br>z=10/100<br><br>finally a list of height values can be specified<br>i.e. z=value1,value2,value3<br><br>for instance if values at 2m, 10m and 80m are required<br><br>z=2,10,80<br><br>An Arithmetic sequence using Recurring height intervals, the difference is the number of recurrences is defined at the start <br>and the amount to increment the height by is defined at the end<br><br>i.e. z=Rn/min height/height interval<br><br>so if the request was for 20 height levels 50m apart starting at 100m:<br><br>z=R20/100/50<br><br>When not specified data from all available heights SHOULD be returned<br>|
|datetime|query|string|false|Either a date-time or an interval, open or closed. Date and time expressions adhere to RFC 3339. Open intervals are expressed using double-dots.<br>Examples:<br>* A date-time: "2018-02-12T23:20:50Z" * A closed interval: "2018-02-12T00:00:00Z/2018-03-18T12:31:12Z" * Open intervals: "2018-02-12T00:00:00Z/.." or "../2018-03-18T12:31:12Z"<br>Only features that have a temporal property that intersects the value of `datetime` are selected.<br>If a feature has multiple temporal properties, it is the decision of the server whether only a single temporal property is used to determine the extent or all relevant temporal properties.|
|parameter-name|query|string|false|comma delimited list of parameters to retrieve data for.  Valid parameters are listed in the collections metadata|
|resolution-x|query|string|false|Defined if the user requires data at a different resolution from the native resolution of the data along the x-axis<br><br>This is a single value it denotes the number of intervals to retrieve data for along the x-axis<br>  <br>  i.e. resolution-x=10 <br>  <br>would retrieve 10 values along the x-axis from the minimum x coordinate to maximum x coordinate (i.e. a value at both the minimum x and maximum x coordinates and 8 values between).<br>|
|resolution-y|query|string|false|Defined if the user requires data at a different resolution from the native resolution of the data along the y-axis<br><br>This is a single value it denotes the number of intervals to retrieve data for along the y-axis<br>  <br>  i.e. resolution-y=10 <br>  <br>would retrieve 10 values along the y-axis from the minimum y coordinate to maximum y coordinate (i.e. a value at both the minimum y and maximum y coordinates and 8 values between).<br>|
|crs|query|string|false|identifier (id) of the coordinate system to return data in list of valid crs identifiers for the chosen collection are defined in the metadata responses.  If not supplied the coordinate reference system will default to WGS84.|
|f|query|string|false|format to return the data response in|
|limit|query|number|false|Defines the maximum number of features to return in a request|
|collectionId|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="query-end-point-for-area-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-polygon-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="query-end-point-for-area-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-polygon-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Query end point for area queries of instance {instanceId} of collection {collectionId} defined by a polygon

<a id="opIdPostInstanceDataForArea"></a>

> Code samples

```bash
curl https://example.org/edr/collections/string/instances/string/area \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "coords": "string",
    "z": "string",
    "datetime": "string",
    "parameter-name": [
      "string"
    ],
    "crs": "string",
    "resolution-x": "string",
    "resolution-y": "string",
    "f": "string",
    "limit": 0
  }'
```

`POST /collections/{collectionId}/instances/{instanceId}/area`

Return the data values for the data area defined by the query parameters

> Body parameter

```json
{
  "coords": "string",
  "z": "string",
  "datetime": "string",
  "parameter-name": [
    "string"
  ],
  "crs": "string",
  "resolution-x": "string",
  "resolution-y": "string",
  "f": "string",
  "limit": 0
}
```

<h3 id="query-end-point-for-area-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-polygon-1-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|instanceId|path|string|true|Identifier (id) of a specific instance of a collection|
|collectionId|path|string|true|none|
|instanceId|path|string|true|none|
|body|body|object|false|none|
|» coords|body|string|true|Well Known Text Polygon definition|
|» z|body|string|false|none|
|» datetime|body|string|false|none|
|» parameter-name|body|[string]|false|none|
|» crs|body|string|false|none|
|» resolution-x|body|string|false|none|
|» resolution-y|body|string|false|none|
|» f|body|string|false|none|
|» limit|body|number|false|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="query-end-point-for-area-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-polygon-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="query-end-point-for-area-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-polygon-1-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Query end point for Cube queries of instance {instanceId} of collection {collectionId} defined by a cube

<a id="opIdGetInstanceDataForCube"></a>

> Code samples

```bash
curl https://example.org/edr/collections/string/instances/string/cube \
  -H 'Accept: application/json'
```

`GET /collections/{collectionId}/instances/{instanceId}/cube`

Return the data values for the data Cube defined by the query parameters

<h3 id="query-end-point-for-cube-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-cube-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|instanceId|path|string|true|Identifier (id) of a specific instance of a collection|
|bbox|query|[number]|false|Only features that have a geometry that intersects the bounding box are selected.<br>The bounding box is provided as four or six numbers, depending on whether the<br>coordinate reference system includes a vertical axis (height or depth):<br>* Lower left corner, coordinate axis 1<br>* Lower left corner, coordinate axis 2<br>* Minimum value, coordinate axis 3 (optional)<br>* Upper right corner, coordinate axis 1<br>* Upper right corner, coordinate axis 2<br>* Maximum value, coordinate axis 3 (optional)<br>The coordinate reference system of the values is WGS 84 longitude/latitude<br>(https://www.opengis.net/def/crs/OGC/1.3/CRS84) unless a different coordinate<br>reference system is specified in the parameter `bbox-crs`.<br>For WGS 84 longitude/latitude the values are in most cases the sequence of<br>minimum longitude, minimum latitude, maximum longitude and maximum latitude.<br>However, in cases where the box spans the antimeridian the first value<br>(west-most box edge) is larger than the third value (east-most box edge).<br>If the vertical axis is included, the third and the sixth number are the<br>bottom and the top of the 3-dimensional bounding box.<br>If a feature has multiple spatial geometry properties, it is the decision of the<br>server whether only a single spatial geometry property is used to determine<br>the extent or all relevant geometries.|
|z|query|string|false|Define the vertical levels to return data from <br><br>The value will override any vertical values defined in the BBOX query parameter <br><br>A range to return data for all levels between and including 2 defined levels<br><br>i.e. z=minimum value/maximum value<br><br>for instance if all values between and including 10m and 100m<br><br>z=10/100<br><br>A list of height values can be specified<br>i.e. z=value1,value2,value3<br><br>for instance if values at 2m, 10m and 80m are required<br><br>z=2,10,80<br><br>An Arithmetic sequence using Recurring height intervals, the difference is the number of recurrences is defined at the start <br>and the amount to increment the height by is defined at the end<br><br>i.e. z=Rn/min height/height interval<br><br>so if the request was for 20 height levels 50m apart starting at 100m:<br><br>z=R20/100/50<br><br>When not specified data from all available heights SHOULD be returned<br>|
|datetime|query|string|false|Either a date-time or an interval, open or closed. Date and time expressions adhere to RFC 3339. Open intervals are expressed using double-dots.<br>Examples:<br>* A date-time: "2018-02-12T23:20:50Z" * A closed interval: "2018-02-12T00:00:00Z/2018-03-18T12:31:12Z" * Open intervals: "2018-02-12T00:00:00Z/.." or "../2018-03-18T12:31:12Z"<br>Only features that have a temporal property that intersects the value of `datetime` are selected.<br>If a feature has multiple temporal properties, it is the decision of the server whether only a single temporal property is used to determine the extent or all relevant temporal properties.|
|parameter-name|query|string|false|comma delimited list of parameters to retrieve data for.  Valid parameters are listed in the collections metadata|
|resolution-x|query|string|false|Defined if the user requires data at a different resolution from the native resolution of the data along the x-axis<br><br>This is a single value it denotes the number of intervals to retrieve data for along the x-axis<br>  <br>  i.e. resolution-x=10 <br>  <br>would retrieve 10 values along the x-axis from the minimum x coordinate to maximum x coordinate (i.e. a value at both the minimum x and maximum x coordinates and 8 values between).<br>|
|resolution-y|query|string|false|Defined if the user requires data at a different resolution from the native resolution of the data along the y-axis<br><br>This is a single value it denotes the number of intervals to retrieve data for along the y-axis<br>  <br>  i.e. resolution-y=10 <br>  <br>would retrieve 10 values along the y-axis from the minimum y coordinate to maximum y coordinate (i.e. a value at both the minimum y and maximum y coordinates and 8 values between).<br>|
|resolution-z|query|string|false|Defined if the user requires data at a different resolution from the native resolution of the data along the z-axis<br><br>This is a single value it denotes the number of intervals to retrieve data for along the z-axis<br>  <br>  i.e. resolution-z=10 <br>  <br>would retrieve 10 values along the z-axis from the minimum z coordinate to maximum z  coordinate (i.e. a value at both the minimum z and maximum z coordinates and 8 values between).<br>|
|crs|query|string|false|identifier (id) of the coordinate system to return data in list of valid crs identifiers for the chosen collection are defined in the metadata responses.  If not supplied the coordinate reference system will default to WGS84.|
|f|query|string|false|format to return the data response in|
|collectionId|path|string|true|none|
|instanceId|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="query-end-point-for-cube-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-cube-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="query-end-point-for-cube-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-cube-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Query end point for Cube queries of instance {instanceId} of collection {collectionId} defined by a cube

<a id="opIdPostInstanceDataForCube"></a>

> Code samples

```bash
curl https://example.org/edr/collections/string/instances/string/cube \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "bbox": "string",
    "z": "string",
    "datetime": "string",
    "parameter-name": [
      "string"
    ],
    "crs": "string",
    "f": "string"
  }'
```

`POST /collections/{collectionId}/instances/{instanceId}/cube`

Return the data values for the data Cube defined by the query parameters

> Body parameter

```json
{
  "bbox": "string",
  "z": "string",
  "datetime": "string",
  "parameter-name": [
    "string"
  ],
  "crs": "string",
  "f": "string"
}
```

<h3 id="query-end-point-for-cube-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-cube-1-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|instanceId|path|string|true|Identifier (id) of a specific instance of a collection|
|collectionId|path|string|true|none|
|instanceId|path|string|true|none|
|body|body|object|false|none|
|» bbox|body|string|true|none|
|» z|body|string|false|none|
|» datetime|body|string|false|none|
|» parameter-name|body|[string]|false|none|
|» crs|body|string|false|none|
|» f|body|string|false|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="query-end-point-for-cube-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-cube-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="query-end-point-for-cube-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-cube-1-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Query end point for trajectory queries of instance {instanceId} of collection {collectionId} defined by a wkt linestring and a iso8601 time period

<a id="opIdGetInstanceDataForTrajectory"></a>

> Code samples

```bash
curl 'https://example.org/edr/collections/string/instances/string/trajectory?coords=string' \
  -H 'Accept: application/json'
```

`GET /collections/{collectionId}/instances/{instanceId}/trajectory`

Return the data values for the data Polygon defined by the query parameters

<h3 id="query-end-point-for-trajectory-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-wkt-linestring-and-a-iso8601-time-period-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|instanceId|path|string|true|Identifier (id) of a specific instance of a collection|
|coords|query|string|true|Only data that has a geometry that intersects the area defined by the linestring<br>are selected. <br><br>The trajectory is defined using a Well Known Text string following <br><br>A 2D trajectory, on the surface of earth with no time or height dimensions: <br>    coords=LINESTRING(-2.87 51.14 , -2.98 51.36,-3.15 51.03 ,-3.48 50.74 ,-3.36 50.9 )<br><br>A 2D trajectory, on the surface of earth with all for the same time and no height dimension, time value defined in ISO8601 format by the `datetime` query parameter : <br>    coords=LINESTRING(-2.87 51.14 , -2.98 51.36 ,-3.15 51.03 ,-3.48 50.74 ,-3.36 50.9 )&time=2018-02-12T23:00:00Z <br>    <br>A 2D trajectory, on the surface of earth with no time value but at a fixed height level, height defined in the collection height units by the `z` query parameter : <br>    coords=LINESTRING(-2.87 51.14 , -2.98 51.36 ,-3.15 51.03 ,-3.48 50.74 ,-3.36 50.9 )&z=850 <br><br>A 2D trajectory, on the surface of earth with all for the same time and at a fixed height level, time value defined in ISO8601 format by the `datetime` query parameter and height defined in the collection height units by the `z` query parameter : <br>    coords=LINESTRING(-2.87 51.14 , -2.98 51.36 ,-3.15 51.03 ,-3.48 50.74 ,-3.36 50.9 )&time=2018-02-12T23:00:00Z&z=850 <br><br>A 3D trajectory, on the surface of the earth but over a time range with no height values:<br>coords=LINESTRINGM(-2.87 51.14  1560507000,-2.98 51.36  1560507600,-3.15 51.03  1560508200,-3.48 50.74  1560508500,-3.36 50.9  1560510240)<br><br>A 3D trajectory, on the surface of the earth but over a time range with a fixed height value, height defined in the collection height units by the `z` query parameter : <br>coords=LINESTRINGM(-2.87 51.14  1560507000,-2.98 51.36  1560507600,-3.15 51.03  1560508200,-3.48 50.74  1560508500,-3.36 50.9  1560510240)&z=200<br><br><br>A 3D trajectory, through a 3D volume with height or depth, but no defined time:<br>coords=LINESTRINGZ(-2.87 51.14  0.1,-2.98 51.36  0.2,-3.15 51.03  0.3,-3.48 50.74  0.4,-3.36 50.9  0.5)<br><br>A 3D trajectory, through a 3D volume with height or depth, but a fixed time time value defined in ISO8601 format by the `datetime` query parameter:<br>coords=LINESTRINGZ(-2.87 51.14  0.1,-2.98 51.36  0.2,-3.15 51.03  0.3,-3.48 50.74  0.4,-3.36 50.9  0.5)&time=2018-02-12T23:00:00Z<br><br>A 4D trajectory, through a 3D volume but over a time range:<br>coords=LINESTRINGZM(-2.87 51.14 0.1 1560507000,-2.98 51.36 0.2 1560507600,-3.15 51.03 0.3 1560508200, -3.48 50.74 0.4 1560508500, -3.36 50.9 0.5 1560510240)<br>(using either the `time` or `z` parameters with a 4D trajectory wil generate an error response)<br><br>where Z in `LINESTRINGZ` and `LINESTRINGZM` refers to the height value.  <br>`If the specified CRS does not define the height units, the heights units will default to metres above mean sea level`<br><br>and the M in `LINESTRINGM` and `LINESTRINGZM` refers to the number of seconds that have elapsed since the Unix epoch, that is the time 00:00:00 UTC on 1 January 1970. See<br>https://en.wikipedia.org/wiki/Unix_time|
|z|query|string|false|Define the vertical level to return data from <br>i.e. z=level<br><br>for instance if the 850hPa pressure level is being queried<br><br>z=850<br><br>or a range to return data for all levels between and including 2 defined levels<br>i.e. z=minimum value/maximum value<br><br>for instance if all values between and including 10m and 100m<br><br>z=10/100<br><br>finally a list of height values can be specified<br>i.e. z=value1,value2,value3<br><br>for instance if values at 2m, 10m and 80m are required<br><br>z=2,10,80<br><br>An Arithmetic sequence using Recurring height intervals, the difference is the number of recurrences is defined at the start <br>and the amount to increment the height by is defined at the end<br><br>i.e. z=Rn/min height/height interval<br><br>so if the request was for 20 height levels 50m apart starting at 100m:<br><br>z=R20/100/50<br><br>When not specified data from all available heights SHOULD be returned<br>|
|datetime|query|string|false|Either a date-time or an interval, open or closed. Date and time expressions adhere to RFC 3339. Open intervals are expressed using double-dots.<br>Examples:<br>* A date-time: "2018-02-12T23:20:50Z" * A closed interval: "2018-02-12T00:00:00Z/2018-03-18T12:31:12Z" * Open intervals: "2018-02-12T00:00:00Z/.." or "../2018-03-18T12:31:12Z"<br>Only features that have a temporal property that intersects the value of `datetime` are selected.<br>If a feature has multiple temporal properties, it is the decision of the server whether only a single temporal property is used to determine the extent or all relevant temporal properties.|
|parameter-name|query|string|false|comma delimited list of parameters to retrieve data for.  Valid parameters are listed in the collections metadata|
|crs|query|string|false|identifier (id) of the coordinate system to return data in list of valid crs identifiers for the chosen collection are defined in the metadata responses.  If not supplied the coordinate reference system will default to WGS84.|
|f|query|string|false|format to return the data response in|
|collectionId|path|string|true|none|
|instanceId|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="query-end-point-for-trajectory-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-wkt-linestring-and-a-iso8601-time-period-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="query-end-point-for-trajectory-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-wkt-linestring-and-a-iso8601-time-period-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Query end point for trajectory queries of instance {instanceId} of collection {collectionId} defined by a wkt linestring and a iso8601 time period

<a id="opIdPostInstanceDataForTrajectory"></a>

> Code samples

```bash
curl https://example.org/edr/collections/string/instances/string/trajectory \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "coords": "string",
    "z": "string",
    "datetime": "string",
    "parameter-name": [
      "string"
    ],
    "crs": "string",
    "f": "string"
  }'
```

`POST /collections/{collectionId}/instances/{instanceId}/trajectory`

Return the data values for the data Polygon defined by the query parameters

> Body parameter

```json
{
  "coords": "string",
  "z": "string",
  "datetime": "string",
  "parameter-name": [
    "string"
  ],
  "crs": "string",
  "f": "string"
}
```

<h3 id="query-end-point-for-trajectory-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-wkt-linestring-and-a-iso8601-time-period-1-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|instanceId|path|string|true|Identifier (id) of a specific instance of a collection|
|collectionId|path|string|true|none|
|instanceId|path|string|true|none|
|body|body|object|false|none|
|» coords|body|string|true|Well Known Text LineString definition|
|» z|body|string|false|none|
|» datetime|body|string|false|none|
|» parameter-name|body|[string]|false|none|
|» crs|body|string|false|none|
|» f|body|string|false|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="query-end-point-for-trajectory-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-wkt-linestring-and-a-iso8601-time-period-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="query-end-point-for-trajectory-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-wkt-linestring-and-a-iso8601-time-period-1-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Query end point for Corridor queries of instance {instanceId} of collection {collectionId} defined by a polygon

<a id="opIdGetInstanceDataForCorridor"></a>

> Code samples

```bash
curl 'https://example.org/edr/collections/string/instances/string/corridor?coords=string&corridor-width=string&width-units=KM&corridor-height=string&height-units=KM' \
  -H 'Accept: application/json'
```

`GET /collections/{collectionId}/instances/{instanceId}/corridor`

Return the data values for the Corridor defined by the query parameters

<h3 id="query-end-point-for-corridor-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-polygon-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|instanceId|path|string|true|Identifier (id) of a specific instance of a collection|
|coords|query|string|true|Only data that has a geometry that intersects the area defined by the linestring<br>are selected. <br><br>The trajectory is defined using a Well Known Text string following <br><br>A 2D trajectory, on the surface of earth with no time or height dimensions: <br>    coords=LINESTRING(-2.87 51.14 , -2.98 51.36,-3.15 51.03 ,-3.48 50.74 ,-3.36 50.9 )<br><br>A 2D trajectory, on the surface of earth with all for the same time and no height dimension, time value defined in ISO8601 format by the `datetime` query parameter : <br>    coords=LINESTRING(-2.87 51.14 , -2.98 51.36 ,-3.15 51.03 ,-3.48 50.74 ,-3.36 50.9 )&time=2018-02-12T23:00:00Z <br>    <br>A 2D trajectory, on the surface of earth with no time value but at a fixed height level, height defined in the collection height units by the `z` query parameter : <br>    coords=LINESTRING(-2.87 51.14 , -2.98 51.36 ,-3.15 51.03 ,-3.48 50.74 ,-3.36 50.9 )&z=850 <br><br>A 2D trajectory, on the surface of earth with all for the same time and at a fixed height level, time value defined in ISO8601 format by the `datetime` query parameter and height defined in the collection height units by the `z` query parameter : <br>    coords=LINESTRING(-2.87 51.14 , -2.98 51.36 ,-3.15 51.03 ,-3.48 50.74 ,-3.36 50.9 )&time=2018-02-12T23:00:00Z&z=850 <br><br>A 3D trajectory, on the surface of the earth but over a time range with no height values:<br>coords=LINESTRINGM(-2.87 51.14  1560507000,-2.98 51.36  1560507600,-3.15 51.03  1560508200,-3.48 50.74  1560508500,-3.36 50.9  1560510240)<br><br>A 3D trajectory, on the surface of the earth but over a time range with a fixed height value, height defined in the collection height units by the `z` query parameter : <br>coords=LINESTRINGM(-2.87 51.14  1560507000,-2.98 51.36  1560507600,-3.15 51.03  1560508200,-3.48 50.74  1560508500,-3.36 50.9  1560510240)&z=200<br><br><br>A 3D trajectory, through a 3D volume with height or depth, but no defined time:<br>coords=LINESTRINGZ(-2.87 51.14  0.1,-2.98 51.36  0.2,-3.15 51.03  0.3,-3.48 50.74  0.4,-3.36 50.9  0.5)<br><br>A 3D trajectory, through a 3D volume with height or depth, but a fixed time time value defined in ISO8601 format by the `datetime` query parameter:<br>coords=LINESTRINGZ(-2.87 51.14  0.1,-2.98 51.36  0.2,-3.15 51.03  0.3,-3.48 50.74  0.4,-3.36 50.9  0.5)&time=2018-02-12T23:00:00Z<br><br>A 4D trajectory, through a 3D volume but over a time range:<br>coords=LINESTRINGZM(-2.87 51.14 0.1 1560507000,-2.98 51.36 0.2 1560507600,-3.15 51.03 0.3 1560508200, -3.48 50.74 0.4 1560508500, -3.36 50.9 0.5 1560510240)<br>(using either the `time` or `z` parameters with a 4D trajectory wil generate an error response)<br><br>where Z in `LINESTRINGZ` and `LINESTRINGZM` refers to the height value.  <br>`If the specified CRS does not define the height units, the heights units will default to metres above mean sea level`<br><br>and the M in `LINESTRINGM` and `LINESTRINGZM` refers to the number of seconds that have elapsed since the Unix epoch, that is the time 00:00:00 UTC on 1 January 1970. See<br>https://en.wikipedia.org/wiki/Unix_time|
|z|query|string|false|Define the vertical level to return data from <br>i.e. z=level<br><br>for instance if the 850hPa pressure level is being queried<br><br>z=850<br><br>or a range to return data for all levels between and including 2 defined levels<br>i.e. z=minimum value/maximum value<br><br>for instance if all values between and including 10m and 100m<br><br>z=10/100<br><br>finally a list of height values can be specified<br>i.e. z=value1,value2,value3<br><br>for instance if values at 2m, 10m and 80m are required<br><br>z=2,10,80<br><br>An Arithmetic sequence using Recurring height intervals, the difference is the number of recurrences is defined at the start <br>and the amount to increment the height by is defined at the end<br><br>i.e. z=Rn/min height/height interval<br><br>so if the request was for 20 height levels 50m apart starting at 100m:<br><br>z=R20/100/50<br><br>When not specified data from all available heights SHOULD be returned<br>|
|datetime|query|string|false|Either a date-time or an interval, open or closed. Date and time expressions adhere to RFC 3339. Open intervals are expressed using double-dots.<br>Examples:<br>* A date-time: "2018-02-12T23:20:50Z" * A closed interval: "2018-02-12T00:00:00Z/2018-03-18T12:31:12Z" * Open intervals: "2018-02-12T00:00:00Z/.." or "../2018-03-18T12:31:12Z"<br>Only features that have a temporal property that intersects the value of `datetime` are selected.<br>If a feature has multiple temporal properties, it is the decision of the server whether only a single temporal property is used to determine the extent or all relevant temporal properties.|
|parameter-name|query|string|false|comma delimited list of parameters to retrieve data for.  Valid parameters are listed in the collections metadata|
|corridor-width|query|string|true|width of the corridor<br><br>The width value represents the whole width of the corridor where<br>the trajectory supplied in the `coords` query parameter is the centre<br>point of the corridor<br><br>`corridor-width={width}`<br><br>e.g.  corridor-width=100<br><br>Would be a request for a corridor 100 units wide with the coords parameter values being the centre point of the requested corridor, <br>the request would be for data values 50 units either side of the trajectory coordinates defined in the coords parameter. <br><br>The width units supported by the collection will be provided in the API metadata responses<br>|
|width-units|query|string|true|Distance units for the corridor-width parameter|
|corridor-height|query|string|true|height of the corridor<br><br>The height value represents the whole height of the corridor where<br>the trajectory supplied in the `coords` query parameter is the centre<br>point of the corridor<br><br>`corridor-height={height}`<br><br>e.g.  corridor-height=100<br><br>Would be a request for a corridor 100 units high with the coords parameter values being the centre point of the requested corridor, <br>the request would be for data values 50 units either side of the trajectory coordinates defined in the coords parameter. <br><br>The height units supported by the collection will be provided in the API metadata responses<br>|
|height-units|query|string|true|Distance units for the corridor-height parameter|
|resolution-x|query|string|false|Defined if the user requires data at a different resolution from the native resolution of the data along the x-axis<br><br>This is a single value it denotes the number of intervals to retrieve data for along the x-axis<br>  <br>  i.e. resolution-x=10 <br>  <br>would retrieve 10 values along the x-axis from the minimum x coordinate to maximum x coordinate (i.e. a value at both the minimum x and maximum x coordinates and 8 values between).<br>|
|resolution-z|query|string|false|Defined if the user requires data at a different resolution from the native resolution of the data along the z-axis<br><br>This is a single value it denotes the number of intervals to retrieve data for along the z-axis<br>  <br>  i.e. resolution-z=10 <br>  <br>would retrieve 10 values along the z-axis from the minimum z coordinate to maximum z  coordinate (i.e. a value at both the minimum z and maximum z coordinates and 8 values between).<br>|
|crs|query|string|false|identifier (id) of the coordinate system to return data in list of valid crs identifiers for the chosen collection are defined in the metadata responses.  If not supplied the coordinate reference system will default to WGS84.|
|f|query|string|false|format to return the data response in|
|collectionId|path|string|true|none|
|instanceId|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="query-end-point-for-corridor-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-polygon-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="query-end-point-for-corridor-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-polygon-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Query end point for Corridor queries of instance {instanceId} of collection {collectionId} defined by a polygon

<a id="opIdPostInstanceDataForCorridor"></a>

> Code samples

```bash
curl https://example.org/edr/collections/string/instances/string/corridor \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "coords": "string",
    "z": "string",
    "datetime": "string",
    "parameter-name": [
      "string"
    ],
    "corridor-width": "string",
    "width-units": "string",
    "corridor-height": "string",
    "height-units": "string",
    "resolution-x": "string",
    "resolution-y": "string",
    "crs": "string",
    "f": "string"
  }'
```

`POST /collections/{collectionId}/instances/{instanceId}/corridor`

Return the data values for the Corridor defined by the query parameters

> Body parameter

```json
{
  "coords": "string",
  "z": "string",
  "datetime": "string",
  "parameter-name": [
    "string"
  ],
  "corridor-width": "string",
  "width-units": "string",
  "corridor-height": "string",
  "height-units": "string",
  "resolution-x": "string",
  "resolution-y": "string",
  "crs": "string",
  "f": "string"
}
```

<h3 id="query-end-point-for-corridor-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-polygon-1-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|instanceId|path|string|true|Identifier (id) of a specific instance of a collection|
|collectionId|path|string|true|none|
|instanceId|path|string|true|none|
|body|body|object|false|none|
|» coords|body|string|true|Well Known Text LineString definition|
|» z|body|string|false|none|
|» datetime|body|string|false|none|
|» parameter-name|body|[string]|false|none|
|» corridor-width|body|string|true|none|
|» width-units|body|string|true|none|
|» corridor-height|body|string|true|none|
|» height-units|body|string|true|none|
|» resolution-x|body|string|false|none|
|» resolution-y|body|string|false|none|
|» crs|body|string|false|none|
|» f|body|string|false|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="query-end-point-for-corridor-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-polygon-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="query-end-point-for-corridor-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-polygon-1-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## List available location identifers for the instance

<a id="opIdGetListDataInstanceLocations"></a>

> Code samples

```bash
curl https://example.org/edr/collections/string/instances/string/locations \
  -H 'Accept: application/json'
```

`GET /collections/{collectionId}/instances/{instanceId}/locations`

List the locations available for the instance of the collection

<h3 id="list-available-location-identifers-for-the-instance-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|instanceId|path|string|true|Identifier (id) of a specific instance of a collection|
|bbox|query|[number]|false|Only features that have a geometry that intersects the bounding box are selected.<br>The bounding box is provided as four or six numbers, depending on whether the<br>coordinate reference system includes a vertical axis (height or depth):<br>* Lower left corner, coordinate axis 1<br>* Lower left corner, coordinate axis 2<br>* Minimum value, coordinate axis 3 (optional)<br>* Upper right corner, coordinate axis 1<br>* Upper right corner, coordinate axis 2<br>* Maximum value, coordinate axis 3 (optional)<br>The coordinate reference system of the values is WGS 84 longitude/latitude<br>(https://www.opengis.net/def/crs/OGC/1.3/CRS84) unless a different coordinate<br>reference system is specified in the parameter `bbox-crs`.<br>For WGS 84 longitude/latitude the values are in most cases the sequence of<br>minimum longitude, minimum latitude, maximum longitude and maximum latitude.<br>However, in cases where the box spans the antimeridian the first value<br>(west-most box edge) is larger than the third value (east-most box edge).<br>If the vertical axis is included, the third and the sixth number are the<br>bottom and the top of the 3-dimensional bounding box.<br>If a feature has multiple spatial geometry properties, it is the decision of the<br>server whether only a single spatial geometry property is used to determine<br>the extent or all relevant geometries.|
|datetime|query|string|false|Either a date-time or an interval, open or closed. Date and time expressions adhere to RFC 3339. Open intervals are expressed using double-dots.<br>Examples:<br>* A date-time: "2018-02-12T23:20:50Z" * A closed interval: "2018-02-12T00:00:00Z/2018-03-18T12:31:12Z" * Open intervals: "2018-02-12T00:00:00Z/.." or "../2018-03-18T12:31:12Z"<br>Only features that have a temporal property that intersects the value of `datetime` are selected.<br>If a feature has multiple temporal properties, it is the decision of the server whether only a single temporal property is used to determine the extent or all relevant temporal properties.|
|limit|query|number|false|Defines the maximum number of features to return in a request|
|collectionId|path|string|true|none|
|instanceId|path|string|true|none|

> Example responses

> 200 Response

```json
"string"
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="list-available-location-identifers-for-the-instance-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|List of pre-existing items available for retrieval|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="list-available-location-identifers-for-the-instance-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## List available location identifers for the instance

<a id="opIdPostListDataInstanceLocations"></a>

> Code samples

```bash
curl https://example.org/edr/collections/string/instances/string/locations \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "bbox": "string",
    "datetime": "string",
    "limit": 0
  }'
```

`POST /collections/{collectionId}/instances/{instanceId}/locations`

List the locations available for the instance of the collection

> Body parameter

```json
{
  "bbox": "string",
  "datetime": "string",
  "limit": 0
}
```

<h3 id="list-available-location-identifers-for-the-instance-1-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|instanceId|path|string|true|Identifier (id) of a specific instance of a collection|
|collectionId|path|string|true|none|
|instanceId|path|string|true|none|
|body|body|object|false|none|
|» bbox|body|string|false|none|
|» datetime|body|string|false|none|
|» limit|body|number|false|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="list-available-location-identifers-for-the-instance-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="list-available-location-identifers-for-the-instance-1-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Query end point for queries of instance {instanceId} of collection {collectionId} defined by a location id

<a id="opIdGetInstanceDataForLocation"></a>

> Code samples

```bash
curl https://example.org/edr/collections/string/instances/string/locations/string \
  -H 'Accept: application/json'
```

`GET /collections/{collectionId}/instances/{instanceId}/locations/{locationId}`

Return data the for the location defined by locid

<h3 id="query-end-point-for-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-location-id-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|instanceId|path|string|true|Identifier (id) of a specific instance of a collection|
|locationId|path|string|true|Comma delimited list of location identifiers (i.e. EGLL or EGLL,YBBN,CYOW or London,Brisbane)|
|datetime|query|string|false|Either a date-time or an interval, open or closed. Date and time expressions adhere to RFC 3339. Open intervals are expressed using double-dots.<br>Examples:<br>* A date-time: "2018-02-12T23:20:50Z" * A closed interval: "2018-02-12T00:00:00Z/2018-03-18T12:31:12Z" * Open intervals: "2018-02-12T00:00:00Z/.." or "../2018-03-18T12:31:12Z"<br>Only features that have a temporal property that intersects the value of `datetime` are selected.<br>If a feature has multiple temporal properties, it is the decision of the server whether only a single temporal property is used to determine the extent or all relevant temporal properties.|
|crs|query|string|false|identifier (id) of the coordinate system to return data in list of valid crs identifiers for the chosen collection are defined in the metadata responses.  If not supplied the coordinate reference system will default to WGS84.|
|f|query|string|false|format to return the data response in|
|limit|query|number|false|Defines the maximum number of features to return in a request|
|collectionId|path|string|true|none|
|instanceId|path|string|true|none|
|locationId|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="query-end-point-for-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-location-id-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="query-end-point-for-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-location-id-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

## Query end point for queries of instance {instanceId} of collection {collectionId} defined by a location id

<a id="opIdPostInstanceDataForLocation"></a>

> Code samples

```bash
curl https://example.org/edr/collections/string/instances/string/locations/string \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "datetime": "string",
    "parameter-name": [
      "string"
    ],
    "crs": "string",
    "f": "string",
    "limit": 0
  }'
```

`POST /collections/{collectionId}/instances/{instanceId}/locations/{locationId}`

Return data the for the location defined by locid

> Body parameter

```json
{
  "datetime": "string",
  "parameter-name": [
    "string"
  ],
  "crs": "string",
  "f": "string",
  "limit": 0
}
```

<h3 id="query-end-point-for-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-location-id-1-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|collectionId|path|string|true|Identifier (id) of a specific collection|
|instanceId|path|string|true|Identifier (id) of a specific instance of a collection|
|locationId|path|string|true|Comma delimited list of location identifiers (i.e. EGLL or EGLL,YBBN,CYOW or London,Brisbane)|
|collectionId|path|string|true|none|
|instanceId|path|string|true|none|
|locationId|path|string|true|none|
|body|body|object|false|none|
|» datetime|body|string|false|none|
|» parameter-name|body|[string]|false|none|
|» crs|body|string|false|none|
|» f|body|string|false|none|
|» limit|body|number|false|none|

> Example responses

> 200 Response

```json
{
  "type": "Coverage",
  "domainType": "string",
  "coverages": [
    {
      "type": "Coverage",
      "domain": {
        "type": "Domain",
        "domainType": "string",
        "axes": {
          "x": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "y": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "z": {
            "dataType": "string",
            "values": [
              0
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              0
            ]
          },
          "t": {
            "dataType": "string",
            "values": [
              "string"
            ],
            "coordinates": [
              "string",
              "string"
            ],
            "bounds": [
              "string"
            ]
          }
        },
        "referencing": [
          {
            "coordinates": [
              "string"
            ],
            "system": {
              "calendar": "string",
              "timeScale": "string",
              "type": "string"
            }
          }
        ]
      },
      "ranges": {
        "property1": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        },
        "property2": {
          "values": [
            0
          ],
          "type": "NdArray",
          "dataType": "float",
          "shape": [
            0
          ],
          "axisNames": [
            "string"
          ]
        }
      }
    }
  ],
  "parameters": {
    "property1": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    },
    "property2": {
      "id": "string",
      "type": "Parameter",
      "description": {
        "property1": "string",
        "property2": "string"
      },
      "observedProperty": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "description": {
          "property1": "string",
          "property2": "string"
        },
        "categories": [
          {
            "id": "string",
            "label": {
              "property1": "string",
              "property2": "string"
            },
            "description": {
              "property1": "string",
              "property2": "string"
            }
          }
        ]
      },
      "unit": {
        "id": "string",
        "label": {
          "property1": "string",
          "property2": "string"
        },
        "symbol": "string"
      },
      "categoryEncoding": {
        "property1": 0,
        "property2": 0
      }
    }
  },
  "ranges": {
    "property1": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    },
    "property2": {
      "values": [
        0
      ],
      "type": "NdArray",
      "dataType": "float",
      "shape": [
        0
      ],
      "axisNames": [
        "string"
      ]
    }
  },
  "referencing": [
    {
      "coordinates": [
        "string"
      ],
      "system": {
        "calendar": "string",
        "timeScale": "string",
        "type": "string"
      }
    }
  ]
}
```

> 400 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 404 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> 413 Response

```json
{
  "code": "string",
  "description": "string"
}
```

> default Response

```json
{
  "code": "string",
  "description": "string"
}
```

<h3 id="query-end-point-for-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-location-id-1-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Data ranges required to construct valid queries for the choosen data collection|Inline|
|202|Accepted|Data request still being processed|None|
|308|Permanent Redirect|Request will take a significant time to process|None|
|400|Bad Request|Invalid request.|Inline|
|404|Not Found|Requested data not found.|Inline|
|413|Payload Too Large|Requested data volume to large to be handled by this service.|Inline|
|default|Default|An error occured.|Inline|

<h3 id="query-end-point-for-queries-of-instance-instanceid-of-collection-collectionid-defined-by-a-location-id-1-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|true|none|Coverage domain type|
|domainType|string|false|none|none|
|coverages|[object]|false|none|none|
|» type|string|true|none|Coverage domain type|
|» domain|object|true|none|A Domain, which defines a set of positions and their extent in one or more referencing systems|
|» » type|string|true|none|none|
|» » domainType|string|false|none|none|
|» » axes|object|true|none|none|
|» » » *oneOf*|object|false|none|Grid domain: x and y are required, z and t optional|
|» » » x|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » y|object|true|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » z|object|false|none|Simple axis with numeric values|
|» » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[number]|true|none|none|
|» » » » bounds|[number]|false|none|none|
|» » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » start|number|true|none|none|
|» » » » stop|number|true|none|none|
|» » » » num|integer|true|none|none|
|» » » t|object|false|none|Simple axis with string values (e.g. time strings)|
|» » » » dataType|string|false|none|none|
|» » » » values|array|true|none|none|
|» » » » coordinates|[string]|false|none|none|
|» » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » values|[string]|true|none|none|
|» » » » bounds|[string]|false|none|none|
|» » » *oneOf*|object|false|none|Trajectory domain: mandatory composite axis and optional z axis|
|» » » axes|object|false|none|none|
|» » » » composite|object|true|none|Tuple-based axis|
|» » » » » dataType|string|true|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|true|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » dataType|string|true|none|none|
|» » » » » values|[[number \| string]]|true|none|none|
|» » » » » coordinates|object|true|none|none|
|» » » » z|object|false|none|Simple axis with numeric values|
|» » » » » *oneOf*|object|false|none|Axis defined by list of numeric axis values and optional bounds|
|» » » » » dataType|string|false|none|none|
|» » » » » values|array|true|none|none|
|» » » » » coordinates|[string]|false|none|none|
|» » » » » bounds|array|false|none|Optional axis bounds. Shall be twice as long (and same data type) as "values"|
|» » » » » values|[number]|true|none|none|
|» » » » » bounds|[number]|false|none|none|
|» » » » » *oneOf*|object|false|none|A regularly-spaced numeric axis|
|» » » » » start|number|true|none|none|
|» » » » » stop|number|true|none|none|
|» » » » » num|integer|true|none|none|
|» » referencing|[object]|false|none|none|
|» » » coordinates|[string]|true|none|none|
|» » » system|object|true|none|none|
|» » » » type|string|true|none|none|
|» » » » *oneOf*|object|false|none|Temporal reference system|
|» » » » calendar|string|true|none|none|
|» » » » timeScale|string|false|none|none|
|» » » » *oneOf*|object|false|none|An identifier-based reference system|
|» » » » id|string|false|none|none|
|» » » » label|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » targetConcept|object|true|none|none|
|» » » » » id|string|false|none|none|
|» » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » **additionalProperties**|string|false|none|none|
|» » » » identifiers|object|false|none|none|
|» » » » » **additionalProperties**|object|false|none|none|
|» » » » » » id|string|false|none|none|
|» » » » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» » » » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » » » **additionalProperties**|string|false|none|none|
|» ranges|object|true|none|none|
|» » **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » » type|string|true|none|none|
|» » » dataType|string|true|none|none|
|» » » shape|[number]|false|none|none|
|» » » axisNames|[string]|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[number \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[integer \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » values|[string \| null]|true|none|none|
|» » » *oneOf*|object|false|none|none|
|» » » shape|object|true|none|none|
|» » » axisNames|object|true|none|none|
|parameters|object|false|none|none|
|» **additionalProperties**|object|false|none|Represents metadata about the values of the coverage|
|» » id|string|false|none|none|
|» » type|string|true|none|Type of the parameter object, SHALL be "Parameter"|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » observedProperty|object|true|none|A definition of the quantity being measured.|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » categories|[object]|false|none|none|
|» » » » id|string|true|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » unit|object|false|none|The units of measure|
|» » » id|string|false|none|none|
|» » » label|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » symbol|string \| object|false|none|none|
|» » » » *oneOf*|string|false|none|none|
|» » » » *oneOf*|object|false|none|none|
|» » » » type|string|true|none|none|
|» » » » value|string|true|none|none|
|» » » *anyOf*|object|false|none|none|
|» » » *anyOf*|object|false|none|none|
|» » categoryEncoding|object|false|none|Maps IDs of categories in the observedProperty to range values|
|» » » **additionalProperties**|integer \| [integer]|false|none|none|
|» » » » *oneOf*|integer|false|none|none|
|» » » » *oneOf*|[integer]|false|none|none|
|*anonymous*|[integer]|false|none|none|
|ranges|object|false|none|none|
|» **additionalProperties**|object|false|none|Object representing a multidimensional (>= 0D) array with named axes, encoded as a flat one-dimensional array in row-major order|
|» » type|string|true|none|none|
|» » dataType|string|true|none|none|
|» » shape|[number]|false|none|none|
|» » axisNames|[string]|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[number \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[integer \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » values|[string \| null]|true|none|none|
|» » *oneOf*|object|false|none|none|
|» » shape|object|true|none|none|
|» » axisNames|object|true|none|none|
|referencing|[object]|false|none|none|
|» coordinates|[string]|true|none|none|
|» system|object|true|none|none|
|» » type|string|true|none|none|
|» » *oneOf*|object|false|none|Temporal reference system|
|» » calendar|string|true|none|none|
|» » timeScale|string|false|none|none|
|» » *oneOf*|object|false|none|An identifier-based reference system|
|» » id|string|false|none|none|
|» » label|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » description|object|false|none|Object representing an internationalised string.|
|» » » **additionalProperties**|string|false|none|none|
|» » targetConcept|object|true|none|none|
|» » » id|string|false|none|none|
|» » » label|object|true|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » » description|object|false|none|Object representing an internationalised string.|
|» » » » **additionalProperties**|string|false|none|none|
|» » identifiers|object|false|none|none|
|» » » **additionalProperties**|object|false|none|none|
|» » » » id|string|false|none|none|
|» » » » label|object|true|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|
|» » » » description|object|false|none|Object representing an internationalised string.|
|» » » » » **additionalProperties**|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|Coverage|
|type|CoverageCollection|
|type|Domain|
|» type|Coverage|
|» » type|Domain|
|» » » » » dataType|tuple|
|» » » type|NdArray|
|» » » dataType|float|
|» » » dataType|integer|
|» » » dataType|string|
|» » type|Parameter|
|» » type|NdArray|
|» » dataType|float|
|» » dataType|integer|
|» » dataType|string|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **404**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **413**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

Status Code **default**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|true|none|none|
|description|string|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>
