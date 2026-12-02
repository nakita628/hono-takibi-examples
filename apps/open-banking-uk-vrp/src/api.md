<h1 id="obl-vrp-profile">OBL VRP Profile v4.0.1</h1>

> Scroll down for code samples, example requests and responses. Select a language for code samples from the tabs above or the mobile navigation menu.

VRP OpenAPI Specification.

**Please Note**: There are no optional fields, if a field is not marked as “Required” it is a Conditional field.

Base URLs:

* <a href="https://raw.githubusercontent.com/open-banking/v4.0/pisp">https://raw.githubusercontent.com/open-banking/v4.0/pisp</a>

<a href="https://www.openbanking.org.uk/terms">Terms of service</a>
Email: <a href="mailto:ServiceDesk@openbanking.org.uk">Service Desk</a> 
License: <a href="https://www.openbanking.org.uk/open-licence">open-licence</a>

# Authentication

- oAuth2 authentication. TPP client credential authorisation flow with the ASPSP

    - Flow: clientCredentials
    - Token URL = [https://authserver.example/token](https://authserver.example/token)

|Scope|Scope Description|
|---|---|
|payments|Generic payment scope|

- oAuth2 authentication. OAuth flow, it is required when the PSU needs to perform SCA with the ASPSP when a TPP wants to access an ASPSP resource owned by the PSU

    - Flow: authorizationCode
    - Authorization URL = [https://authserver.example/authorization](https://authserver.example/authorization)
    - Token URL = [https://authserver.example/token](https://authserver.example/token)

|Scope|Scope Description|
|---|---|
|payments|Generic payment scope|

<h1 id="obl-vrp-profile-domestic-vrp-consents">Domestic VRP Consents</h1>

## Create a domestic VRP consent

<a id="opIddomesticVrpConsentsPost"></a>

> Code samples

```bash
curl http://localhost:8080/domestic-vrp-consents \
  -X POST \
  -H 'Content-Type: application/json; charset=utf-8' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -H 'x-idempotency-key: string' \
  -H 'x-jws-signature: string' \
  -d '{
    "Data": {
      "ReadRefundAccount": "Yes",
      "ControlParameters": {
        "ValidFromDateTime": "1970-01-01T00:00:00Z",
        "ValidToDateTime": "1970-01-01T00:00:00Z",
        "MaximumIndividualAmount": {
          "Amount": "string",
          "Currency": "str"
        },
        "PeriodicLimits": [
          {
            "PeriodType": "Day",
            "PeriodAlignment": "Consent",
            "Amount": "string",
            "Currency": "str"
          }
        ],
        "VRPType": [
          "string"
        ],
        "PSUAuthenticationMethods": [
          "string"
        ],
        "PSUInteractionTypes": [
          "InSession"
        ],
        "SupplementaryData": {}
      },
      "Initiation": {
        "DebtorAccount": {
          "SchemeName": "string",
          "Identification": "string",
          "Name": "string",
          "SecondaryIdentification": "string",
          "Proxy": {
            "Identification": "string",
            "Code": "TELE",
            "Type": "string"
          }
        },
        "CreditorAccount": {
          "SchemeName": "string",
          "Identification": "string",
          "Name": "string",
          "SecondaryIdentification": "string",
          "Proxy": {
            "Identification": "string",
            "Code": "TELE",
            "Type": "string"
          }
        },
        "CreditorPostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        },
        "UltimateCreditor": {
          "Name": "string",
          "Identification": "string",
          "LEI": "IZ9Q00LZEVUKWCQY6X15",
          "SchemeName": "string",
          "PostalAddress": {
            "AddressType": "BIZZ",
            "Department": "string",
            "SubDepartment": "string",
            "StreetName": "string",
            "BuildingNumber": "string",
            "BuildingName": "string",
            "Floor": "string",
            "UnitNumber": "string",
            "Room": "string",
            "PostBox": "string",
            "TownLocationName": "string",
            "DistrictName": "string",
            "CareOf": "string",
            "PostCode": "string",
            "TownName": "string",
            "CountrySubDivision": "string",
            "Country": "string",
            "AddressLine": [
              "string"
            ]
          }
        },
        "UltimateDebtor": {
          "Name": "string",
          "Identification": "string",
          "LEI": "IZ9Q00LZEVUKWCQY6X15",
          "SchemeName": "string",
          "PostalAddress": {
            "AddressType": "BIZZ",
            "Department": "string",
            "SubDepartment": "string",
            "StreetName": "string",
            "BuildingNumber": "string",
            "BuildingName": "string",
            "Floor": "string",
            "UnitNumber": "string",
            "Room": "string",
            "PostBox": "string",
            "TownLocationName": "string",
            "DistrictName": "string",
            "CareOf": "string",
            "PostCode": "string",
            "TownName": "string",
            "CountrySubDivision": "string",
            "Country": "string",
            "AddressLine": [
              "string"
            ]
          }
        },
        "RemittanceInformation": {
          "Structured": [
            {
              "ReferredDocumentInformation": [
                {
                  "Code": "CINV",
                  "Issuer": "string",
                  "Number": "string",
                  "RelatedDate": "1970-01-01T00:00:00Z",
                  "LineDetails": [
                    "string"
                  ]
                }
              ],
              "ReferredDocumentAmount": "string",
              "CreditorReferenceInformation": {
                "Code": "DISP",
                "Issuer": "string",
                "Reference": "string"
              },
              "Invoicer": "string",
              "Invoicee": "string",
              "TaxRemittance": "string",
              "AdditionalRemittanceInformation": [
                "string"
              ]
            }
          ],
          "Unstructured": [
            "string"
          ]
        },
        "RegulatoryReporting": [
          {
            "DebitCreditReportingIndicator": "CRED",
            "Authority": {
              "Name": "string",
              "CountryCode": "string"
            },
            "Details": [
              {
                "Type": "string",
                "Date": "1970-01-01T00:00:00Z",
                "Country": "string",
                "Amount": {
                  "Amount": "string",
                  "Currency": "str"
                },
                "Information": [
                  "string"
                ]
              }
            ]
          }
        ]
      }
    },
    "Risk": {
      "PaymentContextCode": "BillingGoodsAndServicesInAdvance",
      "MerchantCategoryCode": "stri",
      "MerchantCustomerIdentification": "string",
      "ContractPresentIndicator": true,
      "BeneficiaryPrepopulatedIndicator": true,
      "PaymentPurposeCode": "BKDF",
      "CategoryPurposeCode": "BONU",
      "BeneficiaryAccountType": "Business",
      "DeliveryAddress": {
        "AddressType": "BIZZ",
        "Department": "string",
        "SubDepartment": "string",
        "StreetName": "string",
        "BuildingNumber": "string",
        "BuildingName": "string",
        "Floor": "string",
        "UnitNumber": "string",
        "Room": "string",
        "PostBox": "string",
        "TownLocationName": "string",
        "DistrictName": "string",
        "CareOf": "string",
        "PostCode": "string",
        "TownName": "string",
        "CountrySubDivision": "string",
        "Country": "string",
        "AddressLine": [
          "string"
        ]
      }
    }
  }'
```

`POST /domestic-vrp-consents`

Enables a PISP to ask an ASPSP to create a new domestic-vrp-consent resource, by sending a copy of the consent to the ASPSP.

> Body parameter

```json
{
  "Data": {
    "ReadRefundAccount": "Yes",
    "ControlParameters": {
      "ValidFromDateTime": "1970-01-01T00:00:00Z",
      "ValidToDateTime": "1970-01-01T00:00:00Z",
      "MaximumIndividualAmount": {
        "Amount": "string",
        "Currency": "str"
      },
      "PeriodicLimits": [
        {
          "PeriodType": "Day",
          "PeriodAlignment": "Consent",
          "Amount": "string",
          "Currency": "str"
        }
      ],
      "VRPType": [
        "string"
      ],
      "PSUAuthenticationMethods": [
        "string"
      ],
      "PSUInteractionTypes": [
        "InSession"
      ],
      "SupplementaryData": {}
    },
    "Initiation": {
      "DebtorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "CreditorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "CreditorPostalAddress": {
        "AddressType": "BIZZ",
        "Department": "string",
        "SubDepartment": "string",
        "StreetName": "string",
        "BuildingNumber": "string",
        "BuildingName": "string",
        "Floor": "string",
        "UnitNumber": "string",
        "Room": "string",
        "PostBox": "string",
        "TownLocationName": "string",
        "DistrictName": "string",
        "CareOf": "string",
        "PostCode": "string",
        "TownName": "string",
        "CountrySubDivision": "string",
        "Country": "string",
        "AddressLine": [
          "string"
        ]
      },
      "UltimateCreditor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "UltimateDebtor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "RemittanceInformation": {
        "Structured": [
          {
            "ReferredDocumentInformation": [
              {
                "Code": "CINV",
                "Issuer": "string",
                "Number": "string",
                "RelatedDate": "1970-01-01T00:00:00Z",
                "LineDetails": [
                  "string"
                ]
              }
            ],
            "ReferredDocumentAmount": "string",
            "CreditorReferenceInformation": {
              "Code": "DISP",
              "Issuer": "string",
              "Reference": "string"
            },
            "Invoicer": "string",
            "Invoicee": "string",
            "TaxRemittance": "string",
            "AdditionalRemittanceInformation": [
              "string"
            ]
          }
        ],
        "Unstructured": [
          "string"
        ]
      },
      "RegulatoryReporting": [
        {
          "DebitCreditReportingIndicator": "CRED",
          "Authority": {
            "Name": "string",
            "CountryCode": "string"
          },
          "Details": [
            {
              "Type": "string",
              "Date": "1970-01-01T00:00:00Z",
              "Country": "string",
              "Amount": {
                "Amount": "string",
                "Currency": "str"
              },
              "Information": [
                "string"
              ]
            }
          ]
        }
      ]
    }
  },
  "Risk": {
    "PaymentContextCode": "BillingGoodsAndServicesInAdvance",
    "MerchantCategoryCode": "stri",
    "MerchantCustomerIdentification": "string",
    "ContractPresentIndicator": true,
    "BeneficiaryPrepopulatedIndicator": true,
    "PaymentPurposeCode": "BKDF",
    "CategoryPurposeCode": "BONU",
    "BeneficiaryAccountType": "Business",
    "DeliveryAddress": {
      "AddressType": "BIZZ",
      "Department": "string",
      "SubDepartment": "string",
      "StreetName": "string",
      "BuildingNumber": "string",
      "BuildingName": "string",
      "Floor": "string",
      "UnitNumber": "string",
      "Room": "string",
      "PostBox": "string",
      "TownLocationName": "string",
      "DistrictName": "string",
      "CareOf": "string",
      "PostCode": "string",
      "TownName": "string",
      "CountrySubDivision": "string",
      "Country": "string",
      "AddressLine": [
        "string"
      ]
    }
  }
}
```

<h3 id="create-a-domestic-vrp-consent-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|x-fapi-auth-date|header|string|false|The time when the PSU last logged in with the TPP. <br>All dates in the HTTP headers are represented as RFC 7231 Full Dates. An example is below: <br>Sun, 10 Sep 2017 19:43:31 UTC|
|x-fapi-customer-ip-address|header|string|false|The PSU's IP address if the PSU is currently logged in with the TPP.|
|x-fapi-interaction-id|header|string|false|An RFC4122 UID used as a correlation id.|
|Authorization|header|string|true|An Authorisation Token as per https://tools.ietf.org/html/rfc6750|
|x-idempotency-key|header|string|true|Every request will be processed only once per x-idempotency-key.  The<br>Idempotency Key will be valid for 24 hours.<br>|
|x-jws-signature|header|string|true|A detached JWS signature of the body of the payload.|
|x-customer-user-agent|header|string|false|Indicates the user-agent that the PSU is using.|
|x-client-id|header|string|false|Only used if an ASPSP requires the client ID in order to return rate limit headers. <br><br>TPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.<br><br>This header __must not__ be used for client authentication<br>|
|body|body|[OBDomesticVRPConsentRequest](#schemaobdomesticvrpconsentrequest)|true|Default|
|» Data|body|object|true|none|
|» » ReadRefundAccount|body|string|false|Indicates whether the `RefundAccount` object should be included in the response<br>|
|» » ControlParameters|body|[OBDomesticVRPControlParameters](#schemaobdomesticvrpcontrolparameters)|true|none|
|» » Initiation|body|[OBDomesticVRPInitiation](#schemaobdomesticvrpinitiation)|true|none|
|» Risk|body|[OBRisk1](#schemaobrisk1)|true|The Risk section is sent by the initiating party to the ASPSP.<br>It is used to specify additional details for risk scoring for Payments.|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» » ReadRefundAccount|Yes|
|» » ReadRefundAccount|No|

> Example responses

> 201 Response

```json
{
  "Data": {
    "ReadRefundAccount": "Yes",
    "ConsentId": "string",
    "CreationDateTime": "1970-01-01T00:00:00Z",
    "Status": "AWAU",
    "StatusReason": [
      {
        "StatusReasonCode": "ERIN",
        "StatusReasonDescription": "string",
        "Path": "string"
      }
    ],
    "StatusUpdateDateTime": "1970-01-01T00:00:00Z",
    "ControlParameters": {
      "ValidFromDateTime": "1970-01-01T00:00:00Z",
      "ValidToDateTime": "1970-01-01T00:00:00Z",
      "MaximumIndividualAmount": {
        "Amount": "string",
        "Currency": "str"
      },
      "PeriodicLimits": [
        {
          "PeriodType": "Day",
          "PeriodAlignment": "Consent",
          "Amount": "string",
          "Currency": "str"
        }
      ],
      "VRPType": [
        "string"
      ],
      "PSUAuthenticationMethods": [
        "string"
      ],
      "PSUInteractionTypes": [
        "InSession"
      ],
      "SupplementaryData": {}
    },
    "Initiation": {
      "DebtorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "CreditorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "CreditorPostalAddress": {
        "AddressType": "BIZZ",
        "Department": "string",
        "SubDepartment": "string",
        "StreetName": "string",
        "BuildingNumber": "string",
        "BuildingName": "string",
        "Floor": "string",
        "UnitNumber": "string",
        "Room": "string",
        "PostBox": "string",
        "TownLocationName": "string",
        "DistrictName": "string",
        "CareOf": "string",
        "PostCode": "string",
        "TownName": "string",
        "CountrySubDivision": "string",
        "Country": "string",
        "AddressLine": [
          "string"
        ]
      },
      "UltimateCreditor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "UltimateDebtor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "RemittanceInformation": {
        "Structured": [
          {
            "ReferredDocumentInformation": [
              {
                "Code": "CINV",
                "Issuer": "string",
                "Number": "string",
                "RelatedDate": "1970-01-01T00:00:00Z",
                "LineDetails": [
                  "string"
                ]
              }
            ],
            "ReferredDocumentAmount": "string",
            "CreditorReferenceInformation": {
              "Code": "DISP",
              "Issuer": "string",
              "Reference": "string"
            },
            "Invoicer": "string",
            "Invoicee": "string",
            "TaxRemittance": "string",
            "AdditionalRemittanceInformation": [
              "string"
            ]
          }
        ],
        "Unstructured": [
          "string"
        ]
      },
      "RegulatoryReporting": [
        {
          "DebitCreditReportingIndicator": "CRED",
          "Authority": {
            "Name": "string",
            "CountryCode": "string"
          },
          "Details": [
            {
              "Type": "string",
              "Date": "1970-01-01T00:00:00Z",
              "Country": "string",
              "Amount": {
                "Amount": "string",
                "Currency": "str"
              },
              "Information": [
                "string"
              ]
            }
          ]
        }
      ]
    },
    "DebtorAccount": {
      "SchemeName": "string",
      "Identification": "string",
      "Name": "string",
      "SecondaryIdentification": "string",
      "Proxy": {
        "Identification": "string",
        "Code": "TELE",
        "Type": "string"
      }
    }
  },
  "Risk": {
    "PaymentContextCode": "BillingGoodsAndServicesInAdvance",
    "MerchantCategoryCode": "stri",
    "MerchantCustomerIdentification": "string",
    "ContractPresentIndicator": true,
    "BeneficiaryPrepopulatedIndicator": true,
    "PaymentPurposeCode": "BKDF",
    "CategoryPurposeCode": "BONU",
    "BeneficiaryAccountType": "Business",
    "DeliveryAddress": {
      "AddressType": "BIZZ",
      "Department": "string",
      "SubDepartment": "string",
      "StreetName": "string",
      "BuildingNumber": "string",
      "BuildingName": "string",
      "Floor": "string",
      "UnitNumber": "string",
      "Room": "string",
      "PostBox": "string",
      "TownLocationName": "string",
      "DistrictName": "string",
      "CareOf": "string",
      "PostCode": "string",
      "TownName": "string",
      "CountrySubDivision": "string",
      "Country": "string",
      "AddressLine": [
        "string"
      ]
    }
  },
  "Links": {
    "Self": "http://example.com",
    "First": "http://example.com",
    "Prev": "http://example.com",
    "Next": "http://example.com",
    "Last": "http://example.com"
  },
  "Meta": {}
}
```

> 400 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

> 403 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

> 409 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

> 422 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

> 500 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

<h3 id="create-a-domestic-vrp-consent-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Default response|[OBDomesticVRPConsentResponse](#schemaobdomesticvrpconsentresponse)|
|400|Bad Request|Bad request|[OBErrorResponse1](#schemaoberrorresponse1)|
|401|Unauthorized|Unauthorized|None|
|403|Forbidden|Forbidden|[OBErrorResponse1](#schemaoberrorresponse1)|
|405|Method Not Allowed|Method Not Allowed|None|
|406|Not Acceptable|Not Acceptable|None|
|409|Conflict|Conflict|[OBErrorResponse1](#schemaoberrorresponse1)|
|415|Unsupported Media Type|Unsupported Media Type|None|
|422|Unprocessable Entity|Duplicate Idempotency key|[OBErrorResponse1](#schemaoberrorresponse1)|
|429|Too Many Requests|Too Many Requests|None|
|500|Internal Server Error|Internal Server Error|[OBErrorResponse1](#schemaoberrorresponse1)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|201|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|201|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|201|payload-version|string||Optional header to aid migration across API versions.  Indicates the version of JSON schema being sent/received|
|201|RateLimit-Policy|string||TPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.<br><br>A non-empty list of Quota Policy Items. The Item value __MUST__ be a String.<br><br>Example:<br>`RateLimit-Policy: "default";q=100;w=10`<br><br>The **REQUIRED** "q" parameter indicates the quota allocated by this policy measured in quota units.<br><br>The **OPTIONAL** "w" parameter value conveys a time window.<br>|
|201|RateLimit|string||TPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.<br><br>A server uses the "RateLimit" response header field to communicate the current service limit for a quota policy for a particular partition key.<br><br>Example:<br>`RateLimit: "default";r=50;t=30`<br><br>The **REQUIRED** "r" parameter value conveys the remaining quota units for the identified policy.<br><br>The **OPTIONAL** "t" parameter value conveys the time window reset time for the identified policy.<br>|
|400|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|400|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|401|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|403|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|403|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|405|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|406|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|409|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|409|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|415|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|422|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|422|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|429|Retry-After|integer||Number in seconds to wait|
|429|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|500|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|500|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
TPPOAuth2Security ( Scopes: payments )
</aside>

## Get a Domestic VRP Consent

<a id="opIddomesticVrpConsentsGet"></a>

> Code samples

```bash
curl http://localhost:8080/domestic-vrp-consents/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /domestic-vrp-consents/{ConsentId}`

Enables a PISP to retrieve the status of a Domestic VRP Consent.

<h3 id="get-a-domestic-vrp-consent-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|ConsentId|path|string|true|ConsentId|
|x-fapi-auth-date|header|string|false|The time when the PSU last logged in with the TPP. <br>All dates in the HTTP headers are represented as RFC 7231 Full Dates. An example is below: <br>Sun, 10 Sep 2017 19:43:31 UTC|
|x-fapi-customer-ip-address|header|string|false|The PSU's IP address if the PSU is currently logged in with the TPP.|
|x-fapi-interaction-id|header|string|false|An RFC4122 UID used as a correlation id.|
|Authorization|header|string|true|An Authorisation Token as per https://tools.ietf.org/html/rfc6750|
|x-customer-user-agent|header|string|false|Indicates the user-agent that the PSU is using.|
|x-client-id|header|string|false|Only used if an ASPSP requires the client ID in order to return rate limit headers. <br><br>TPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.<br><br>This header __must not__ be used for client authentication<br>|

> Example responses

> 200 Response

```json
{
  "Data": {
    "ReadRefundAccount": "Yes",
    "ConsentId": "string",
    "CreationDateTime": "1970-01-01T00:00:00Z",
    "Status": "AWAU",
    "StatusReason": [
      {
        "StatusReasonCode": "ERIN",
        "StatusReasonDescription": "string",
        "Path": "string"
      }
    ],
    "StatusUpdateDateTime": "1970-01-01T00:00:00Z",
    "ControlParameters": {
      "ValidFromDateTime": "1970-01-01T00:00:00Z",
      "ValidToDateTime": "1970-01-01T00:00:00Z",
      "MaximumIndividualAmount": {
        "Amount": "string",
        "Currency": "str"
      },
      "PeriodicLimits": [
        {
          "PeriodType": "Day",
          "PeriodAlignment": "Consent",
          "Amount": "string",
          "Currency": "str"
        }
      ],
      "VRPType": [
        "string"
      ],
      "PSUAuthenticationMethods": [
        "string"
      ],
      "PSUInteractionTypes": [
        "InSession"
      ],
      "SupplementaryData": {}
    },
    "Initiation": {
      "DebtorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "CreditorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "CreditorPostalAddress": {
        "AddressType": "BIZZ",
        "Department": "string",
        "SubDepartment": "string",
        "StreetName": "string",
        "BuildingNumber": "string",
        "BuildingName": "string",
        "Floor": "string",
        "UnitNumber": "string",
        "Room": "string",
        "PostBox": "string",
        "TownLocationName": "string",
        "DistrictName": "string",
        "CareOf": "string",
        "PostCode": "string",
        "TownName": "string",
        "CountrySubDivision": "string",
        "Country": "string",
        "AddressLine": [
          "string"
        ]
      },
      "UltimateCreditor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "UltimateDebtor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "RemittanceInformation": {
        "Structured": [
          {
            "ReferredDocumentInformation": [
              {
                "Code": "CINV",
                "Issuer": "string",
                "Number": "string",
                "RelatedDate": "1970-01-01T00:00:00Z",
                "LineDetails": [
                  "string"
                ]
              }
            ],
            "ReferredDocumentAmount": "string",
            "CreditorReferenceInformation": {
              "Code": "DISP",
              "Issuer": "string",
              "Reference": "string"
            },
            "Invoicer": "string",
            "Invoicee": "string",
            "TaxRemittance": "string",
            "AdditionalRemittanceInformation": [
              "string"
            ]
          }
        ],
        "Unstructured": [
          "string"
        ]
      },
      "RegulatoryReporting": [
        {
          "DebitCreditReportingIndicator": "CRED",
          "Authority": {
            "Name": "string",
            "CountryCode": "string"
          },
          "Details": [
            {
              "Type": "string",
              "Date": "1970-01-01T00:00:00Z",
              "Country": "string",
              "Amount": {
                "Amount": "string",
                "Currency": "str"
              },
              "Information": [
                "string"
              ]
            }
          ]
        }
      ]
    },
    "DebtorAccount": {
      "SchemeName": "string",
      "Identification": "string",
      "Name": "string",
      "SecondaryIdentification": "string",
      "Proxy": {
        "Identification": "string",
        "Code": "TELE",
        "Type": "string"
      }
    }
  },
  "Risk": {
    "PaymentContextCode": "BillingGoodsAndServicesInAdvance",
    "MerchantCategoryCode": "stri",
    "MerchantCustomerIdentification": "string",
    "ContractPresentIndicator": true,
    "BeneficiaryPrepopulatedIndicator": true,
    "PaymentPurposeCode": "BKDF",
    "CategoryPurposeCode": "BONU",
    "BeneficiaryAccountType": "Business",
    "DeliveryAddress": {
      "AddressType": "BIZZ",
      "Department": "string",
      "SubDepartment": "string",
      "StreetName": "string",
      "BuildingNumber": "string",
      "BuildingName": "string",
      "Floor": "string",
      "UnitNumber": "string",
      "Room": "string",
      "PostBox": "string",
      "TownLocationName": "string",
      "DistrictName": "string",
      "CareOf": "string",
      "PostCode": "string",
      "TownName": "string",
      "CountrySubDivision": "string",
      "Country": "string",
      "AddressLine": [
        "string"
      ]
    }
  },
  "Links": {
    "Self": "http://example.com",
    "First": "http://example.com",
    "Prev": "http://example.com",
    "Next": "http://example.com",
    "Last": "http://example.com"
  },
  "Meta": {}
}
```

> 400 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

> 403 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

> 500 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

<h3 id="get-a-domestic-vrp-consent-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Default response|[OBDomesticVRPConsentResponse](#schemaobdomesticvrpconsentresponse)|
|400|Bad Request|Bad request|[OBErrorResponse1](#schemaoberrorresponse1)|
|401|Unauthorized|Unauthorized|None|
|403|Forbidden|Forbidden|[OBErrorResponse1](#schemaoberrorresponse1)|
|405|Method Not Allowed|Method Not Allowed|None|
|406|Not Acceptable|Not Acceptable|None|
|415|Unsupported Media Type|Unsupported Media Type|None|
|429|Too Many Requests|Too Many Requests|None|
|500|Internal Server Error|Internal Server Error|[OBErrorResponse1](#schemaoberrorresponse1)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|200|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|200|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|200|payload-version|string||Optional header to aid migration across API versions.  Indicates the version of JSON schema being sent/received|
|200|RateLimit-Policy|string||TPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.<br><br>A non-empty list of Quota Policy Items. The Item value __MUST__ be a String.<br><br>Example:<br>`RateLimit-Policy: "default";q=100;w=10`<br><br>The **REQUIRED** "q" parameter indicates the quota allocated by this policy measured in quota units.<br><br>The **OPTIONAL** "w" parameter value conveys a time window.<br>|
|200|RateLimit|string||TPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.<br><br>A server uses the "RateLimit" response header field to communicate the current service limit for a quota policy for a particular partition key.<br><br>Example:<br>`RateLimit: "default";r=50;t=30`<br><br>The **REQUIRED** "r" parameter value conveys the remaining quota units for the identified policy.<br><br>The **OPTIONAL** "t" parameter value conveys the time window reset time for the identified policy.<br>|
|400|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|400|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|401|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|403|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|403|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|405|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|406|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|415|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|429|Retry-After|integer||Number in seconds to wait|
|429|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|500|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|500|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
TPPOAuth2Security ( Scopes: payments )
</aside>

## Replace an existing domestic VRP consent

<a id="opIddomesticVrpConsentsPut"></a>

> Code samples

```bash
curl http://localhost:8080/domestic-vrp-consents/string \
  -X PUT \
  -H 'Content-Type: application/json; charset=utf-8' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -H 'x-idempotency-key: string' \
  -H 'x-jws-signature: string' \
  -d '{
    "Data": {
      "ReadRefundAccount": "Yes",
      "ControlParameters": {
        "ValidFromDateTime": "1970-01-01T00:00:00Z",
        "ValidToDateTime": "1970-01-01T00:00:00Z",
        "MaximumIndividualAmount": {
          "Amount": "string",
          "Currency": "str"
        },
        "PeriodicLimits": [
          {
            "PeriodType": "Day",
            "PeriodAlignment": "Consent",
            "Amount": "string",
            "Currency": "str"
          }
        ],
        "VRPType": [
          "string"
        ],
        "PSUAuthenticationMethods": [
          "string"
        ],
        "PSUInteractionTypes": [
          "InSession"
        ],
        "SupplementaryData": {}
      },
      "Initiation": {
        "DebtorAccount": {
          "SchemeName": "string",
          "Identification": "string",
          "Name": "string",
          "SecondaryIdentification": "string",
          "Proxy": {
            "Identification": "string",
            "Code": "TELE",
            "Type": "string"
          }
        },
        "CreditorAccount": {
          "SchemeName": "string",
          "Identification": "string",
          "Name": "string",
          "SecondaryIdentification": "string",
          "Proxy": {
            "Identification": "string",
            "Code": "TELE",
            "Type": "string"
          }
        },
        "CreditorPostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        },
        "UltimateCreditor": {
          "Name": "string",
          "Identification": "string",
          "LEI": "IZ9Q00LZEVUKWCQY6X15",
          "SchemeName": "string",
          "PostalAddress": {
            "AddressType": "BIZZ",
            "Department": "string",
            "SubDepartment": "string",
            "StreetName": "string",
            "BuildingNumber": "string",
            "BuildingName": "string",
            "Floor": "string",
            "UnitNumber": "string",
            "Room": "string",
            "PostBox": "string",
            "TownLocationName": "string",
            "DistrictName": "string",
            "CareOf": "string",
            "PostCode": "string",
            "TownName": "string",
            "CountrySubDivision": "string",
            "Country": "string",
            "AddressLine": [
              "string"
            ]
          }
        },
        "UltimateDebtor": {
          "Name": "string",
          "Identification": "string",
          "LEI": "IZ9Q00LZEVUKWCQY6X15",
          "SchemeName": "string",
          "PostalAddress": {
            "AddressType": "BIZZ",
            "Department": "string",
            "SubDepartment": "string",
            "StreetName": "string",
            "BuildingNumber": "string",
            "BuildingName": "string",
            "Floor": "string",
            "UnitNumber": "string",
            "Room": "string",
            "PostBox": "string",
            "TownLocationName": "string",
            "DistrictName": "string",
            "CareOf": "string",
            "PostCode": "string",
            "TownName": "string",
            "CountrySubDivision": "string",
            "Country": "string",
            "AddressLine": [
              "string"
            ]
          }
        },
        "RemittanceInformation": {
          "Structured": [
            {
              "ReferredDocumentInformation": [
                {
                  "Code": "CINV",
                  "Issuer": "string",
                  "Number": "string",
                  "RelatedDate": "1970-01-01T00:00:00Z",
                  "LineDetails": [
                    "string"
                  ]
                }
              ],
              "ReferredDocumentAmount": "string",
              "CreditorReferenceInformation": {
                "Code": "DISP",
                "Issuer": "string",
                "Reference": "string"
              },
              "Invoicer": "string",
              "Invoicee": "string",
              "TaxRemittance": "string",
              "AdditionalRemittanceInformation": [
                "string"
              ]
            }
          ],
          "Unstructured": [
            "string"
          ]
        },
        "RegulatoryReporting": [
          {
            "DebitCreditReportingIndicator": "CRED",
            "Authority": {
              "Name": "string",
              "CountryCode": "string"
            },
            "Details": [
              {
                "Type": "string",
                "Date": "1970-01-01T00:00:00Z",
                "Country": "string",
                "Amount": {
                  "Amount": "string",
                  "Currency": "str"
                },
                "Information": [
                  "string"
                ]
              }
            ]
          }
        ]
      }
    },
    "Risk": {
      "PaymentContextCode": "BillingGoodsAndServicesInAdvance",
      "MerchantCategoryCode": "stri",
      "MerchantCustomerIdentification": "string",
      "ContractPresentIndicator": true,
      "BeneficiaryPrepopulatedIndicator": true,
      "PaymentPurposeCode": "BKDF",
      "CategoryPurposeCode": "BONU",
      "BeneficiaryAccountType": "Business",
      "DeliveryAddress": {
        "AddressType": "BIZZ",
        "Department": "string",
        "SubDepartment": "string",
        "StreetName": "string",
        "BuildingNumber": "string",
        "BuildingName": "string",
        "Floor": "string",
        "UnitNumber": "string",
        "Room": "string",
        "PostBox": "string",
        "TownLocationName": "string",
        "DistrictName": "string",
        "CareOf": "string",
        "PostCode": "string",
        "TownName": "string",
        "CountrySubDivision": "string",
        "Country": "string",
        "AddressLine": [
          "string"
        ]
      }
    }
  }'
```

`PUT /domestic-vrp-consents/{ConsentId}`

Enables a PISP to replace an existing Domestic VRP Consent resource.  

This endpoint **must** only be used for the migration of Domestic VRP Consent resource data across API Standard versions where the ASPSP supports this PUT function.


> Body parameter

```json
{
  "Data": {
    "ReadRefundAccount": "Yes",
    "ControlParameters": {
      "ValidFromDateTime": "1970-01-01T00:00:00Z",
      "ValidToDateTime": "1970-01-01T00:00:00Z",
      "MaximumIndividualAmount": {
        "Amount": "string",
        "Currency": "str"
      },
      "PeriodicLimits": [
        {
          "PeriodType": "Day",
          "PeriodAlignment": "Consent",
          "Amount": "string",
          "Currency": "str"
        }
      ],
      "VRPType": [
        "string"
      ],
      "PSUAuthenticationMethods": [
        "string"
      ],
      "PSUInteractionTypes": [
        "InSession"
      ],
      "SupplementaryData": {}
    },
    "Initiation": {
      "DebtorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "CreditorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "CreditorPostalAddress": {
        "AddressType": "BIZZ",
        "Department": "string",
        "SubDepartment": "string",
        "StreetName": "string",
        "BuildingNumber": "string",
        "BuildingName": "string",
        "Floor": "string",
        "UnitNumber": "string",
        "Room": "string",
        "PostBox": "string",
        "TownLocationName": "string",
        "DistrictName": "string",
        "CareOf": "string",
        "PostCode": "string",
        "TownName": "string",
        "CountrySubDivision": "string",
        "Country": "string",
        "AddressLine": [
          "string"
        ]
      },
      "UltimateCreditor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "UltimateDebtor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "RemittanceInformation": {
        "Structured": [
          {
            "ReferredDocumentInformation": [
              {
                "Code": "CINV",
                "Issuer": "string",
                "Number": "string",
                "RelatedDate": "1970-01-01T00:00:00Z",
                "LineDetails": [
                  "string"
                ]
              }
            ],
            "ReferredDocumentAmount": "string",
            "CreditorReferenceInformation": {
              "Code": "DISP",
              "Issuer": "string",
              "Reference": "string"
            },
            "Invoicer": "string",
            "Invoicee": "string",
            "TaxRemittance": "string",
            "AdditionalRemittanceInformation": [
              "string"
            ]
          }
        ],
        "Unstructured": [
          "string"
        ]
      },
      "RegulatoryReporting": [
        {
          "DebitCreditReportingIndicator": "CRED",
          "Authority": {
            "Name": "string",
            "CountryCode": "string"
          },
          "Details": [
            {
              "Type": "string",
              "Date": "1970-01-01T00:00:00Z",
              "Country": "string",
              "Amount": {
                "Amount": "string",
                "Currency": "str"
              },
              "Information": [
                "string"
              ]
            }
          ]
        }
      ]
    }
  },
  "Risk": {
    "PaymentContextCode": "BillingGoodsAndServicesInAdvance",
    "MerchantCategoryCode": "stri",
    "MerchantCustomerIdentification": "string",
    "ContractPresentIndicator": true,
    "BeneficiaryPrepopulatedIndicator": true,
    "PaymentPurposeCode": "BKDF",
    "CategoryPurposeCode": "BONU",
    "BeneficiaryAccountType": "Business",
    "DeliveryAddress": {
      "AddressType": "BIZZ",
      "Department": "string",
      "SubDepartment": "string",
      "StreetName": "string",
      "BuildingNumber": "string",
      "BuildingName": "string",
      "Floor": "string",
      "UnitNumber": "string",
      "Room": "string",
      "PostBox": "string",
      "TownLocationName": "string",
      "DistrictName": "string",
      "CareOf": "string",
      "PostCode": "string",
      "TownName": "string",
      "CountrySubDivision": "string",
      "Country": "string",
      "AddressLine": [
        "string"
      ]
    }
  }
}
```

<h3 id="replace-an-existing-domestic-vrp-consent-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|ConsentId|path|string|true|ConsentId|
|x-fapi-auth-date|header|string|false|The time when the PSU last logged in with the TPP. <br>All dates in the HTTP headers are represented as RFC 7231 Full Dates. An example is below: <br>Sun, 10 Sep 2017 19:43:31 UTC|
|x-fapi-customer-ip-address|header|string|false|The PSU's IP address if the PSU is currently logged in with the TPP.|
|x-fapi-interaction-id|header|string|false|An RFC4122 UID used as a correlation id.|
|Authorization|header|string|true|An Authorisation Token as per https://tools.ietf.org/html/rfc6750|
|x-idempotency-key|header|string|true|Every request will be processed only once per x-idempotency-key.  The<br>Idempotency Key will be valid for 24 hours.<br>|
|x-jws-signature|header|string|true|A detached JWS signature of the body of the payload.|
|x-customer-user-agent|header|string|false|Indicates the user-agent that the PSU is using.|
|x-client-id|header|string|false|Only used if an ASPSP requires the client ID in order to return rate limit headers. <br><br>TPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.<br><br>This header __must not__ be used for client authentication<br>|
|body|body|[OBDomesticVRPConsentRequest](#schemaobdomesticvrpconsentrequest)|true|Default|
|» Data|body|object|true|none|
|» » ReadRefundAccount|body|string|false|Indicates whether the `RefundAccount` object should be included in the response<br>|
|» » ControlParameters|body|[OBDomesticVRPControlParameters](#schemaobdomesticvrpcontrolparameters)|true|none|
|» » Initiation|body|[OBDomesticVRPInitiation](#schemaobdomesticvrpinitiation)|true|none|
|» Risk|body|[OBRisk1](#schemaobrisk1)|true|The Risk section is sent by the initiating party to the ASPSP.<br>It is used to specify additional details for risk scoring for Payments.|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» » ReadRefundAccount|Yes|
|» » ReadRefundAccount|No|

> Example responses

> 200 Response

```json
{
  "Data": {
    "ReadRefundAccount": "Yes",
    "ConsentId": "string",
    "CreationDateTime": "1970-01-01T00:00:00Z",
    "Status": "AWAU",
    "StatusReason": [
      {
        "StatusReasonCode": "ERIN",
        "StatusReasonDescription": "string",
        "Path": "string"
      }
    ],
    "StatusUpdateDateTime": "1970-01-01T00:00:00Z",
    "ControlParameters": {
      "ValidFromDateTime": "1970-01-01T00:00:00Z",
      "ValidToDateTime": "1970-01-01T00:00:00Z",
      "MaximumIndividualAmount": {
        "Amount": "string",
        "Currency": "str"
      },
      "PeriodicLimits": [
        {
          "PeriodType": "Day",
          "PeriodAlignment": "Consent",
          "Amount": "string",
          "Currency": "str"
        }
      ],
      "VRPType": [
        "string"
      ],
      "PSUAuthenticationMethods": [
        "string"
      ],
      "PSUInteractionTypes": [
        "InSession"
      ],
      "SupplementaryData": {}
    },
    "Initiation": {
      "DebtorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "CreditorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "CreditorPostalAddress": {
        "AddressType": "BIZZ",
        "Department": "string",
        "SubDepartment": "string",
        "StreetName": "string",
        "BuildingNumber": "string",
        "BuildingName": "string",
        "Floor": "string",
        "UnitNumber": "string",
        "Room": "string",
        "PostBox": "string",
        "TownLocationName": "string",
        "DistrictName": "string",
        "CareOf": "string",
        "PostCode": "string",
        "TownName": "string",
        "CountrySubDivision": "string",
        "Country": "string",
        "AddressLine": [
          "string"
        ]
      },
      "UltimateCreditor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "UltimateDebtor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "RemittanceInformation": {
        "Structured": [
          {
            "ReferredDocumentInformation": [
              {
                "Code": "CINV",
                "Issuer": "string",
                "Number": "string",
                "RelatedDate": "1970-01-01T00:00:00Z",
                "LineDetails": [
                  "string"
                ]
              }
            ],
            "ReferredDocumentAmount": "string",
            "CreditorReferenceInformation": {
              "Code": "DISP",
              "Issuer": "string",
              "Reference": "string"
            },
            "Invoicer": "string",
            "Invoicee": "string",
            "TaxRemittance": "string",
            "AdditionalRemittanceInformation": [
              "string"
            ]
          }
        ],
        "Unstructured": [
          "string"
        ]
      },
      "RegulatoryReporting": [
        {
          "DebitCreditReportingIndicator": "CRED",
          "Authority": {
            "Name": "string",
            "CountryCode": "string"
          },
          "Details": [
            {
              "Type": "string",
              "Date": "1970-01-01T00:00:00Z",
              "Country": "string",
              "Amount": {
                "Amount": "string",
                "Currency": "str"
              },
              "Information": [
                "string"
              ]
            }
          ]
        }
      ]
    },
    "DebtorAccount": {
      "SchemeName": "string",
      "Identification": "string",
      "Name": "string",
      "SecondaryIdentification": "string",
      "Proxy": {
        "Identification": "string",
        "Code": "TELE",
        "Type": "string"
      }
    }
  },
  "Risk": {
    "PaymentContextCode": "BillingGoodsAndServicesInAdvance",
    "MerchantCategoryCode": "stri",
    "MerchantCustomerIdentification": "string",
    "ContractPresentIndicator": true,
    "BeneficiaryPrepopulatedIndicator": true,
    "PaymentPurposeCode": "BKDF",
    "CategoryPurposeCode": "BONU",
    "BeneficiaryAccountType": "Business",
    "DeliveryAddress": {
      "AddressType": "BIZZ",
      "Department": "string",
      "SubDepartment": "string",
      "StreetName": "string",
      "BuildingNumber": "string",
      "BuildingName": "string",
      "Floor": "string",
      "UnitNumber": "string",
      "Room": "string",
      "PostBox": "string",
      "TownLocationName": "string",
      "DistrictName": "string",
      "CareOf": "string",
      "PostCode": "string",
      "TownName": "string",
      "CountrySubDivision": "string",
      "Country": "string",
      "AddressLine": [
        "string"
      ]
    }
  },
  "Links": {
    "Self": "http://example.com",
    "First": "http://example.com",
    "Prev": "http://example.com",
    "Next": "http://example.com",
    "Last": "http://example.com"
  },
  "Meta": {}
}
```

> 400 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

> 403 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

> 409 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

> 422 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

> 500 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

<h3 id="replace-an-existing-domestic-vrp-consent-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Default response|[OBDomesticVRPConsentResponse](#schemaobdomesticvrpconsentresponse)|
|400|Bad Request|Bad request|[OBErrorResponse1](#schemaoberrorresponse1)|
|401|Unauthorized|Unauthorized|None|
|403|Forbidden|Forbidden|[OBErrorResponse1](#schemaoberrorresponse1)|
|405|Method Not Allowed|Method Not Allowed|None|
|406|Not Acceptable|Not Acceptable|None|
|409|Conflict|Conflict|[OBErrorResponse1](#schemaoberrorresponse1)|
|415|Unsupported Media Type|Unsupported Media Type|None|
|422|Unprocessable Entity|Duplicate Idempotency key|[OBErrorResponse1](#schemaoberrorresponse1)|
|429|Too Many Requests|Too Many Requests|None|
|500|Internal Server Error|Internal Server Error|[OBErrorResponse1](#schemaoberrorresponse1)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|200|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|200|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|200|payload-version|string||Optional header to aid migration across API versions.  Indicates the version of JSON schema being sent/received|
|200|RateLimit-Policy|string||TPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.<br><br>A non-empty list of Quota Policy Items. The Item value __MUST__ be a String.<br><br>Example:<br>`RateLimit-Policy: "default";q=100;w=10`<br><br>The **REQUIRED** "q" parameter indicates the quota allocated by this policy measured in quota units.<br><br>The **OPTIONAL** "w" parameter value conveys a time window.<br>|
|200|RateLimit|string||TPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.<br><br>A server uses the "RateLimit" response header field to communicate the current service limit for a quota policy for a particular partition key.<br><br>Example:<br>`RateLimit: "default";r=50;t=30`<br><br>The **REQUIRED** "r" parameter value conveys the remaining quota units for the identified policy.<br><br>The **OPTIONAL** "t" parameter value conveys the time window reset time for the identified policy.<br>|
|400|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|400|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|401|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|403|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|403|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|405|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|406|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|409|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|409|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|415|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|422|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|422|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|429|Retry-After|integer||Number in seconds to wait|
|429|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|500|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|500|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
TPPOAuth2Security ( Scopes: payments )
</aside>

## Delete a Domestic VRP Consent

<a id="opIddomesticVrpConsentsDelete"></a>

> Code samples

```bash
curl http://localhost:8080/domestic-vrp-consents/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /domestic-vrp-consents/{ConsentId}`

Enables a PISP to ask an ASPSP to delete a previously consented Domestic VRP Consent resource.

<h3 id="delete-a-domestic-vrp-consent-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|ConsentId|path|string|true|ConsentId|
|x-fapi-auth-date|header|string|false|The time when the PSU last logged in with the TPP. <br>All dates in the HTTP headers are represented as RFC 7231 Full Dates. An example is below: <br>Sun, 10 Sep 2017 19:43:31 UTC|
|x-fapi-customer-ip-address|header|string|false|The PSU's IP address if the PSU is currently logged in with the TPP.|
|x-fapi-interaction-id|header|string|false|An RFC4122 UID used as a correlation id.|
|Authorization|header|string|true|An Authorisation Token as per https://tools.ietf.org/html/rfc6750|
|x-customer-user-agent|header|string|false|Indicates the user-agent that the PSU is using.|
|x-client-id|header|string|false|Only used if an ASPSP requires the client ID in order to return rate limit headers. <br><br>TPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.<br><br>This header __must not__ be used for client authentication<br>|

> Example responses

> 400 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

> 403 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

> 500 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

<h3 id="delete-a-domestic-vrp-consent-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|VRP Consent Deleted|None|
|400|Bad Request|Bad request|[OBErrorResponse1](#schemaoberrorresponse1)|
|401|Unauthorized|Unauthorized|None|
|403|Forbidden|Forbidden|[OBErrorResponse1](#schemaoberrorresponse1)|
|405|Method Not Allowed|Method Not Allowed|None|
|406|Not Acceptable|Not Acceptable|None|
|415|Unsupported Media Type|Unsupported Media Type|None|
|429|Too Many Requests|Too Many Requests|None|
|500|Internal Server Error|Internal Server Error|[OBErrorResponse1](#schemaoberrorresponse1)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|204|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|204|RateLimit-Policy|string||TPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.<br><br>A non-empty list of Quota Policy Items. The Item value __MUST__ be a String.<br><br>Example:<br>`RateLimit-Policy: "default";q=100;w=10`<br><br>The **REQUIRED** "q" parameter indicates the quota allocated by this policy measured in quota units.<br><br>The **OPTIONAL** "w" parameter value conveys a time window.<br>|
|204|RateLimit|string||TPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.<br><br>A server uses the "RateLimit" response header field to communicate the current service limit for a quota policy for a particular partition key.<br><br>Example:<br>`RateLimit: "default";r=50;t=30`<br><br>The **REQUIRED** "r" parameter value conveys the remaining quota units for the identified policy.<br><br>The **OPTIONAL** "t" parameter value conveys the time window reset time for the identified policy.<br>|
|400|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|400|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|401|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|403|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|403|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|405|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|406|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|415|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|429|Retry-After|integer||Number in seconds to wait|
|429|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|500|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|500|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
TPPOAuth2Security ( Scopes: payments )
</aside>

## Update an existing domestic VRP consent

<a id="opIddomesticVrpConsentsPatch"></a>

> Code samples

```bash
curl http://localhost:8080/domestic-vrp-consents/string \
  -X PATCH \
  -H 'Content-Type: application/json-patch+json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -H 'x-idempotency-key: string' \
  -H 'x-jws-signature: string' \
  -d '[
    {
      "op": "add",
      "path": "string",
      "from": "string",
      "value": null
    }
  ]'
```

`PATCH /domestic-vrp-consents/{ConsentId}`

Enables a PISP to update an existing Domestic VRP Consent resource by submitting a JSON Patch payload.

This endpoint **must** only be used for the migration of Domestic VRP Consent resource data across API Standard versions where the ASPSP supports this PATCH function.


> Body parameter

```json
[
  {
    "op": "add",
    "path": "string",
    "from": "string",
    "value": null
  }
]
```

<h3 id="update-an-existing-domestic-vrp-consent-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|ConsentId|path|string|true|ConsentId|
|x-fapi-auth-date|header|string|false|The time when the PSU last logged in with the TPP. <br>All dates in the HTTP headers are represented as RFC 7231 Full Dates. An example is below: <br>Sun, 10 Sep 2017 19:43:31 UTC|
|x-fapi-customer-ip-address|header|string|false|The PSU's IP address if the PSU is currently logged in with the TPP.|
|x-fapi-interaction-id|header|string|false|An RFC4122 UID used as a correlation id.|
|Authorization|header|string|true|An Authorisation Token as per https://tools.ietf.org/html/rfc6750|
|x-idempotency-key|header|string|true|Every request will be processed only once per x-idempotency-key.  The<br>Idempotency Key will be valid for 24 hours.<br>|
|x-jws-signature|header|string|true|A detached JWS signature of the body of the payload.|
|x-customer-user-agent|header|string|false|Indicates the user-agent that the PSU is using.|
|x-client-id|header|string|false|Only used if an ASPSP requires the client ID in order to return rate limit headers. <br><br>TPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.<br><br>This header __must not__ be used for client authentication<br>|
|body|body|[object]|true|Array of Patch Operations as defined in [RFC 6902](https://datatracker.ietf.org/doc/html/rfc6902)|
|» op|body|string|true|The operation to perform|
|» path|body|string|true|The path to the element to operate on as per [RFC 6901](https://datatracker.ietf.org/doc/html/rfc6901)|
|» from|body|string|false|The path to move or copy from as per [RFC 6901](https://datatracker.ietf.org/doc/html/rfc6901)|
|» value|body|object|false|The value to add, replace, or test against. This may be a single string or an array of strings|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» op|add|
|» op|remove|
|» op|replace|
|» op|move|
|» op|copy|
|» op|test|

> Example responses

> 200 Response

```json
{
  "Data": {
    "ReadRefundAccount": "Yes",
    "ConsentId": "string",
    "CreationDateTime": "1970-01-01T00:00:00Z",
    "Status": "AWAU",
    "StatusReason": [
      {
        "StatusReasonCode": "ERIN",
        "StatusReasonDescription": "string",
        "Path": "string"
      }
    ],
    "StatusUpdateDateTime": "1970-01-01T00:00:00Z",
    "ControlParameters": {
      "ValidFromDateTime": "1970-01-01T00:00:00Z",
      "ValidToDateTime": "1970-01-01T00:00:00Z",
      "MaximumIndividualAmount": {
        "Amount": "string",
        "Currency": "str"
      },
      "PeriodicLimits": [
        {
          "PeriodType": "Day",
          "PeriodAlignment": "Consent",
          "Amount": "string",
          "Currency": "str"
        }
      ],
      "VRPType": [
        "string"
      ],
      "PSUAuthenticationMethods": [
        "string"
      ],
      "PSUInteractionTypes": [
        "InSession"
      ],
      "SupplementaryData": {}
    },
    "Initiation": {
      "DebtorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "CreditorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "CreditorPostalAddress": {
        "AddressType": "BIZZ",
        "Department": "string",
        "SubDepartment": "string",
        "StreetName": "string",
        "BuildingNumber": "string",
        "BuildingName": "string",
        "Floor": "string",
        "UnitNumber": "string",
        "Room": "string",
        "PostBox": "string",
        "TownLocationName": "string",
        "DistrictName": "string",
        "CareOf": "string",
        "PostCode": "string",
        "TownName": "string",
        "CountrySubDivision": "string",
        "Country": "string",
        "AddressLine": [
          "string"
        ]
      },
      "UltimateCreditor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "UltimateDebtor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "RemittanceInformation": {
        "Structured": [
          {
            "ReferredDocumentInformation": [
              {
                "Code": "CINV",
                "Issuer": "string",
                "Number": "string",
                "RelatedDate": "1970-01-01T00:00:00Z",
                "LineDetails": [
                  "string"
                ]
              }
            ],
            "ReferredDocumentAmount": "string",
            "CreditorReferenceInformation": {
              "Code": "DISP",
              "Issuer": "string",
              "Reference": "string"
            },
            "Invoicer": "string",
            "Invoicee": "string",
            "TaxRemittance": "string",
            "AdditionalRemittanceInformation": [
              "string"
            ]
          }
        ],
        "Unstructured": [
          "string"
        ]
      },
      "RegulatoryReporting": [
        {
          "DebitCreditReportingIndicator": "CRED",
          "Authority": {
            "Name": "string",
            "CountryCode": "string"
          },
          "Details": [
            {
              "Type": "string",
              "Date": "1970-01-01T00:00:00Z",
              "Country": "string",
              "Amount": {
                "Amount": "string",
                "Currency": "str"
              },
              "Information": [
                "string"
              ]
            }
          ]
        }
      ]
    },
    "DebtorAccount": {
      "SchemeName": "string",
      "Identification": "string",
      "Name": "string",
      "SecondaryIdentification": "string",
      "Proxy": {
        "Identification": "string",
        "Code": "TELE",
        "Type": "string"
      }
    }
  },
  "Risk": {
    "PaymentContextCode": "BillingGoodsAndServicesInAdvance",
    "MerchantCategoryCode": "stri",
    "MerchantCustomerIdentification": "string",
    "ContractPresentIndicator": true,
    "BeneficiaryPrepopulatedIndicator": true,
    "PaymentPurposeCode": "BKDF",
    "CategoryPurposeCode": "BONU",
    "BeneficiaryAccountType": "Business",
    "DeliveryAddress": {
      "AddressType": "BIZZ",
      "Department": "string",
      "SubDepartment": "string",
      "StreetName": "string",
      "BuildingNumber": "string",
      "BuildingName": "string",
      "Floor": "string",
      "UnitNumber": "string",
      "Room": "string",
      "PostBox": "string",
      "TownLocationName": "string",
      "DistrictName": "string",
      "CareOf": "string",
      "PostCode": "string",
      "TownName": "string",
      "CountrySubDivision": "string",
      "Country": "string",
      "AddressLine": [
        "string"
      ]
    }
  },
  "Links": {
    "Self": "http://example.com",
    "First": "http://example.com",
    "Prev": "http://example.com",
    "Next": "http://example.com",
    "Last": "http://example.com"
  },
  "Meta": {}
}
```

> 400 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

> 403 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

> 409 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

> 422 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

> 500 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

<h3 id="update-an-existing-domestic-vrp-consent-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Default response|[OBDomesticVRPConsentResponse](#schemaobdomesticvrpconsentresponse)|
|400|Bad Request|Bad request|[OBErrorResponse1](#schemaoberrorresponse1)|
|401|Unauthorized|Unauthorized|None|
|403|Forbidden|Forbidden|[OBErrorResponse1](#schemaoberrorresponse1)|
|405|Method Not Allowed|Method Not Allowed|None|
|406|Not Acceptable|Not Acceptable|None|
|409|Conflict|Conflict|[OBErrorResponse1](#schemaoberrorresponse1)|
|415|Unsupported Media Type|Unsupported Media Type|None|
|422|Unprocessable Entity|Duplicate Idempotency key|[OBErrorResponse1](#schemaoberrorresponse1)|
|429|Too Many Requests|Too Many Requests|None|
|500|Internal Server Error|Internal Server Error|[OBErrorResponse1](#schemaoberrorresponse1)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|200|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|200|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|200|payload-version|string||Optional header to aid migration across API versions.  Indicates the version of JSON schema being sent/received|
|200|RateLimit-Policy|string||TPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.<br><br>A non-empty list of Quota Policy Items. The Item value __MUST__ be a String.<br><br>Example:<br>`RateLimit-Policy: "default";q=100;w=10`<br><br>The **REQUIRED** "q" parameter indicates the quota allocated by this policy measured in quota units.<br><br>The **OPTIONAL** "w" parameter value conveys a time window.<br>|
|200|RateLimit|string||TPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.<br><br>A server uses the "RateLimit" response header field to communicate the current service limit for a quota policy for a particular partition key.<br><br>Example:<br>`RateLimit: "default";r=50;t=30`<br><br>The **REQUIRED** "r" parameter value conveys the remaining quota units for the identified policy.<br><br>The **OPTIONAL** "t" parameter value conveys the time window reset time for the identified policy.<br>|
|400|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|400|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|401|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|403|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|403|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|405|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|406|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|409|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|409|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|415|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|422|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|422|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|429|Retry-After|integer||Number in seconds to wait|
|429|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|500|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|500|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
TPPOAuth2Security ( Scopes: payments )
</aside>

## Confirm Funds Availability for a Domestic VRP

<a id="opIddomesticVrpConsentsFundsConfirmation"></a>

> Code samples

```bash
curl http://localhost:8080/domestic-vrp-consents/string/funds-confirmation \
  -X POST \
  -H 'Content-Type: application/json; charset=utf-8' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -H 'x-jws-signature: string' \
  -d '{
    "Data": {
      "ConsentId": "string",
      "Reference": "string",
      "InstructedAmount": {
        "Amount": "string",
        "Currency": "str"
      }
    }
  }'
```

`POST /domestic-vrp-consents/{ConsentId}/funds-confirmation`

Enables a PISP to check whether a PSU has sufficient available funds for a Domestic VRP Payment.

> Body parameter

```json
{
  "Data": {
    "ConsentId": "string",
    "Reference": "string",
    "InstructedAmount": {
      "Amount": "string",
      "Currency": "str"
    }
  }
}
```

<h3 id="confirm-funds-availability-for-a-domestic-vrp-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|ConsentId|path|string|true|ConsentId|
|x-fapi-auth-date|header|string|false|The time when the PSU last logged in with the TPP. <br>All dates in the HTTP headers are represented as RFC 7231 Full Dates. An example is below: <br>Sun, 10 Sep 2017 19:43:31 UTC|
|x-fapi-customer-ip-address|header|string|false|The PSU's IP address if the PSU is currently logged in with the TPP.|
|x-fapi-interaction-id|header|string|false|An RFC4122 UID used as a correlation id.|
|Authorization|header|string|true|An Authorisation Token as per https://tools.ietf.org/html/rfc6750|
|x-jws-signature|header|string|true|A detached JWS signature of the body of the payload.|
|x-customer-user-agent|header|string|false|Indicates the user-agent that the PSU is using.|
|x-client-id|header|string|false|Only used if an ASPSP requires the client ID in order to return rate limit headers. <br><br>TPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.<br><br>This header __must not__ be used for client authentication<br>|
|body|body|[OBVRPFundsConfirmationRequest](#schemaobvrpfundsconfirmationrequest)|true|Default|
|» Data|body|object|true|none|
|» » ConsentId|body|string|true|Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation consent resource.|
|» » Reference|body|string|false|Unique reference, as assigned by the PISP, to unambiguously refer to the request related to the payment transaction. This must be the same value as the `Reference` field in the consent.|
|» » InstructedAmount|body|[OBActiveOrHistoricCurrencyAndAmount](#schemaobactiveorhistoriccurrencyandamount)|true|none|

> Example responses

> 201 Response

```json
{
  "Data": {
    "FundsConfirmationId": "string",
    "ConsentId": "string",
    "CreationDateTime": "1970-01-01T00:00:00Z",
    "Reference": "string",
    "FundsAvailableResult": {
      "FundsAvailableDateTime": "1970-01-01T00:00:00Z",
      "FundsAvailable": "Available"
    },
    "InstructedAmount": {
      "Amount": "string",
      "Currency": "str"
    }
  }
}
```

> 400 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

> 403 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

> 500 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

<h3 id="confirm-funds-availability-for-a-domestic-vrp-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Default response|[OBVRPFundsConfirmationResponse](#schemaobvrpfundsconfirmationresponse)|
|400|Bad Request|Bad request|[OBErrorResponse1](#schemaoberrorresponse1)|
|401|Unauthorized|Unauthorized|None|
|403|Forbidden|Forbidden|[OBErrorResponse1](#schemaoberrorresponse1)|
|405|Method Not Allowed|Method Not Allowed|None|
|406|Not Acceptable|Not Acceptable|None|
|415|Unsupported Media Type|Unsupported Media Type|None|
|429|Too Many Requests|Too Many Requests|None|
|500|Internal Server Error|Internal Server Error|[OBErrorResponse1](#schemaoberrorresponse1)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|201|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|201|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|201|RateLimit-Policy|string||TPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.<br><br>A non-empty list of Quota Policy Items. The Item value __MUST__ be a String.<br><br>Example:<br>`RateLimit-Policy: "default";q=100;w=10`<br><br>The **REQUIRED** "q" parameter indicates the quota allocated by this policy measured in quota units.<br><br>The **OPTIONAL** "w" parameter value conveys a time window.<br>|
|201|RateLimit|string||TPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.<br><br>A server uses the "RateLimit" response header field to communicate the current service limit for a quota policy for a particular partition key.<br><br>Example:<br>`RateLimit: "default";r=50;t=30`<br><br>The **REQUIRED** "r" parameter value conveys the remaining quota units for the identified policy.<br><br>The **OPTIONAL** "t" parameter value conveys the time window reset time for the identified policy.<br>|
|400|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|400|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|401|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|403|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|403|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|405|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|406|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|415|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|429|Retry-After|integer||Number in seconds to wait|
|429|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|500|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|500|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
TPPOAuth2Security ( Scopes: payments )
</aside>

<h1 id="obl-vrp-profile-domestic-vrps">Domestic VRPs</h1>

## Initiate a Domestic VRP

<a id="opIddomesticVrpPost"></a>

> Code samples

```bash
curl http://localhost:8080/domestic-vrps \
  -X POST \
  -H 'Content-Type: application/json; charset=utf-8' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -H 'x-jws-signature: string' \
  -H 'x-idempotency-key: string' \
  -d '{
    "Data": {
      "ConsentId": "string",
      "PSUAuthenticationMethod": {},
      "PSUInteractionType": {},
      "VRPType": "string",
      "Initiation": {
        "DebtorAccount": {
          "SchemeName": "string",
          "Identification": "string",
          "Name": "string",
          "SecondaryIdentification": "string",
          "Proxy": {
            "Identification": "string",
            "Code": "TELE",
            "Type": "string"
          }
        },
        "CreditorAccount": {
          "SchemeName": "string",
          "Identification": "string",
          "Name": "string",
          "SecondaryIdentification": "string",
          "Proxy": {
            "Identification": "string",
            "Code": "TELE",
            "Type": "string"
          }
        },
        "CreditorPostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        },
        "UltimateCreditor": {
          "Name": "string",
          "Identification": "string",
          "LEI": "IZ9Q00LZEVUKWCQY6X15",
          "SchemeName": "string",
          "PostalAddress": {
            "AddressType": "BIZZ",
            "Department": "string",
            "SubDepartment": "string",
            "StreetName": "string",
            "BuildingNumber": "string",
            "BuildingName": "string",
            "Floor": "string",
            "UnitNumber": "string",
            "Room": "string",
            "PostBox": "string",
            "TownLocationName": "string",
            "DistrictName": "string",
            "CareOf": "string",
            "PostCode": "string",
            "TownName": "string",
            "CountrySubDivision": "string",
            "Country": "string",
            "AddressLine": [
              "string"
            ]
          }
        },
        "UltimateDebtor": {
          "Name": "string",
          "Identification": "string",
          "LEI": "IZ9Q00LZEVUKWCQY6X15",
          "SchemeName": "string",
          "PostalAddress": {
            "AddressType": "BIZZ",
            "Department": "string",
            "SubDepartment": "string",
            "StreetName": "string",
            "BuildingNumber": "string",
            "BuildingName": "string",
            "Floor": "string",
            "UnitNumber": "string",
            "Room": "string",
            "PostBox": "string",
            "TownLocationName": "string",
            "DistrictName": "string",
            "CareOf": "string",
            "PostCode": "string",
            "TownName": "string",
            "CountrySubDivision": "string",
            "Country": "string",
            "AddressLine": [
              "string"
            ]
          }
        },
        "RemittanceInformation": {
          "Structured": [
            {
              "ReferredDocumentInformation": [
                {
                  "Code": "CINV",
                  "Issuer": "string",
                  "Number": "string",
                  "RelatedDate": "1970-01-01T00:00:00Z",
                  "LineDetails": [
                    "string"
                  ]
                }
              ],
              "ReferredDocumentAmount": "string",
              "CreditorReferenceInformation": {
                "Code": "DISP",
                "Issuer": "string",
                "Reference": "string"
              },
              "Invoicer": "string",
              "Invoicee": "string",
              "TaxRemittance": "string",
              "AdditionalRemittanceInformation": [
                "string"
              ]
            }
          ],
          "Unstructured": [
            "string"
          ]
        },
        "RegulatoryReporting": [
          {
            "DebitCreditReportingIndicator": "CRED",
            "Authority": {
              "Name": "string",
              "CountryCode": "string"
            },
            "Details": [
              {
                "Type": "string",
                "Date": "1970-01-01T00:00:00Z",
                "Country": "string",
                "Amount": {
                  "Amount": "string",
                  "Currency": "str"
                },
                "Information": [
                  "string"
                ]
              }
            ]
          }
        ]
      },
      "Instruction": {
        "InstructionIdentification": "string",
        "EndToEndIdentification": "string",
        "RemittanceInformation": {
          "Structured": [
            {
              "ReferredDocumentInformation": [
                {
                  "Code": "CINV",
                  "Issuer": "string",
                  "Number": "string",
                  "RelatedDate": "1970-01-01T00:00:00Z",
                  "LineDetails": [
                    "string"
                  ]
                }
              ],
              "ReferredDocumentAmount": "string",
              "CreditorReferenceInformation": {
                "Code": "DISP",
                "Issuer": "string",
                "Reference": "string"
              },
              "Invoicer": "string",
              "Invoicee": "string",
              "TaxRemittance": "string",
              "AdditionalRemittanceInformation": [
                "string"
              ]
            }
          ],
          "Unstructured": [
            "string"
          ]
        },
        "LocalInstrument": "string",
        "InstructedAmount": {
          "Amount": "string",
          "Currency": "str"
        },
        "CreditorPostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        },
        "CreditorAccount": {
          "SchemeName": "string",
          "Identification": "string",
          "Name": "string",
          "SecondaryIdentification": "string",
          "Proxy": {
            "Identification": "string",
            "Code": "TELE",
            "Type": "string"
          }
        },
        "UltimateCreditor": {
          "Name": "string",
          "Identification": "string",
          "LEI": "IZ9Q00LZEVUKWCQY6X15",
          "SchemeName": "string",
          "PostalAddress": {
            "AddressType": "BIZZ",
            "Department": "string",
            "SubDepartment": "string",
            "StreetName": "string",
            "BuildingNumber": "string",
            "BuildingName": "string",
            "Floor": "string",
            "UnitNumber": "string",
            "Room": "string",
            "PostBox": "string",
            "TownLocationName": "string",
            "DistrictName": "string",
            "CareOf": "string",
            "PostCode": "string",
            "TownName": "string",
            "CountrySubDivision": "string",
            "Country": "string",
            "AddressLine": [
              "string"
            ]
          }
        },
        "SupplementaryData": {}
      }
    },
    "Risk": {
      "PaymentContextCode": "BillingGoodsAndServicesInAdvance",
      "MerchantCategoryCode": "stri",
      "MerchantCustomerIdentification": "string",
      "ContractPresentIndicator": true,
      "BeneficiaryPrepopulatedIndicator": true,
      "PaymentPurposeCode": "BKDF",
      "CategoryPurposeCode": "BONU",
      "BeneficiaryAccountType": "Business",
      "DeliveryAddress": {
        "AddressType": "BIZZ",
        "Department": "string",
        "SubDepartment": "string",
        "StreetName": "string",
        "BuildingNumber": "string",
        "BuildingName": "string",
        "Floor": "string",
        "UnitNumber": "string",
        "Room": "string",
        "PostBox": "string",
        "TownLocationName": "string",
        "DistrictName": "string",
        "CareOf": "string",
        "PostCode": "string",
        "TownName": "string",
        "CountrySubDivision": "string",
        "Country": "string",
        "AddressLine": [
          "string"
        ]
      }
    }
  }'
```

`POST /domestic-vrps`

Enables a PISP to initiate a Domestic VRP transaction under an already PSU-approved Domestic VRP Consent.

> Body parameter

```json
{
  "Data": {
    "ConsentId": "string",
    "PSUAuthenticationMethod": {},
    "PSUInteractionType": {},
    "VRPType": "string",
    "Initiation": {
      "DebtorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "CreditorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "CreditorPostalAddress": {
        "AddressType": "BIZZ",
        "Department": "string",
        "SubDepartment": "string",
        "StreetName": "string",
        "BuildingNumber": "string",
        "BuildingName": "string",
        "Floor": "string",
        "UnitNumber": "string",
        "Room": "string",
        "PostBox": "string",
        "TownLocationName": "string",
        "DistrictName": "string",
        "CareOf": "string",
        "PostCode": "string",
        "TownName": "string",
        "CountrySubDivision": "string",
        "Country": "string",
        "AddressLine": [
          "string"
        ]
      },
      "UltimateCreditor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "UltimateDebtor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "RemittanceInformation": {
        "Structured": [
          {
            "ReferredDocumentInformation": [
              {
                "Code": "CINV",
                "Issuer": "string",
                "Number": "string",
                "RelatedDate": "1970-01-01T00:00:00Z",
                "LineDetails": [
                  "string"
                ]
              }
            ],
            "ReferredDocumentAmount": "string",
            "CreditorReferenceInformation": {
              "Code": "DISP",
              "Issuer": "string",
              "Reference": "string"
            },
            "Invoicer": "string",
            "Invoicee": "string",
            "TaxRemittance": "string",
            "AdditionalRemittanceInformation": [
              "string"
            ]
          }
        ],
        "Unstructured": [
          "string"
        ]
      },
      "RegulatoryReporting": [
        {
          "DebitCreditReportingIndicator": "CRED",
          "Authority": {
            "Name": "string",
            "CountryCode": "string"
          },
          "Details": [
            {
              "Type": "string",
              "Date": "1970-01-01T00:00:00Z",
              "Country": "string",
              "Amount": {
                "Amount": "string",
                "Currency": "str"
              },
              "Information": [
                "string"
              ]
            }
          ]
        }
      ]
    },
    "Instruction": {
      "InstructionIdentification": "string",
      "EndToEndIdentification": "string",
      "RemittanceInformation": {
        "Structured": [
          {
            "ReferredDocumentInformation": [
              {
                "Code": "CINV",
                "Issuer": "string",
                "Number": "string",
                "RelatedDate": "1970-01-01T00:00:00Z",
                "LineDetails": [
                  "string"
                ]
              }
            ],
            "ReferredDocumentAmount": "string",
            "CreditorReferenceInformation": {
              "Code": "DISP",
              "Issuer": "string",
              "Reference": "string"
            },
            "Invoicer": "string",
            "Invoicee": "string",
            "TaxRemittance": "string",
            "AdditionalRemittanceInformation": [
              "string"
            ]
          }
        ],
        "Unstructured": [
          "string"
        ]
      },
      "LocalInstrument": "string",
      "InstructedAmount": {
        "Amount": "string",
        "Currency": "str"
      },
      "CreditorPostalAddress": {
        "AddressType": "BIZZ",
        "Department": "string",
        "SubDepartment": "string",
        "StreetName": "string",
        "BuildingNumber": "string",
        "BuildingName": "string",
        "Floor": "string",
        "UnitNumber": "string",
        "Room": "string",
        "PostBox": "string",
        "TownLocationName": "string",
        "DistrictName": "string",
        "CareOf": "string",
        "PostCode": "string",
        "TownName": "string",
        "CountrySubDivision": "string",
        "Country": "string",
        "AddressLine": [
          "string"
        ]
      },
      "CreditorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "UltimateCreditor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "SupplementaryData": {}
    }
  },
  "Risk": {
    "PaymentContextCode": "BillingGoodsAndServicesInAdvance",
    "MerchantCategoryCode": "stri",
    "MerchantCustomerIdentification": "string",
    "ContractPresentIndicator": true,
    "BeneficiaryPrepopulatedIndicator": true,
    "PaymentPurposeCode": "BKDF",
    "CategoryPurposeCode": "BONU",
    "BeneficiaryAccountType": "Business",
    "DeliveryAddress": {
      "AddressType": "BIZZ",
      "Department": "string",
      "SubDepartment": "string",
      "StreetName": "string",
      "BuildingNumber": "string",
      "BuildingName": "string",
      "Floor": "string",
      "UnitNumber": "string",
      "Room": "string",
      "PostBox": "string",
      "TownLocationName": "string",
      "DistrictName": "string",
      "CareOf": "string",
      "PostCode": "string",
      "TownName": "string",
      "CountrySubDivision": "string",
      "Country": "string",
      "AddressLine": [
        "string"
      ]
    }
  }
}
```

<h3 id="initiate-a-domestic-vrp-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|x-fapi-auth-date|header|string|false|The time when the PSU last logged in with the TPP. <br>All dates in the HTTP headers are represented as RFC 7231 Full Dates. An example is below: <br>Sun, 10 Sep 2017 19:43:31 UTC|
|x-fapi-customer-ip-address|header|string|false|The PSU's IP address if the PSU is currently logged in with the TPP.|
|x-fapi-interaction-id|header|string|false|An RFC4122 UID used as a correlation id.|
|Authorization|header|string|true|An Authorisation Token as per https://tools.ietf.org/html/rfc6750|
|x-jws-signature|header|string|true|A detached JWS signature of the body of the payload.|
|x-customer-user-agent|header|string|false|Indicates the user-agent that the PSU is using.|
|x-idempotency-key|header|string|true|Every request will be processed only once per x-idempotency-key.  The<br>Idempotency Key will be valid for 24 hours.<br>|
|payload-version|header|string|false|Optional header to aid migration across API versions.  Indicates the version of JSON schema being sent/received|
|x-client-id|header|string|false|Only used if an ASPSP requires the client ID in order to return rate limit headers. <br><br>TPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.<br><br>This header __must not__ be used for client authentication<br>|
|body|body|[OBDomesticVRPRequest](#schemaobdomesticvrprequest)|true|Default|
|» Data|body|object|true|none|
|» » ConsentId|body|string|true|Identifier for the Domestic VRP Consent that this payment is made under.|
|» » PSUAuthenticationMethod|body|object|true|none|
|» » PSUInteractionType|body|object|false|none|
|» » VRPType|body|[OBVRPConsentType](#schemaobvrpconsenttype)|true|none|
|» » Initiation|body|[OBDomesticVRPInitiation](#schemaobdomesticvrpinitiation)|true|none|
|» » Instruction|body|[OBDomesticVRPInstruction](#schemaobdomesticvrpinstruction)|true|none|
|» Risk|body|[OBRisk1](#schemaobrisk1)|true|The Risk section is sent by the initiating party to the ASPSP.<br>It is used to specify additional details for risk scoring for Payments.|

> Example responses

> 201 Response

```json
{
  "Data": {
    "DomesticVRPId": "string",
    "ConsentId": "string",
    "CreationDateTime": "1970-01-01T00:00:00Z",
    "Status": "RCVD",
    "StatusReason": [
      {
        "StatusReasonCode": "ERIN",
        "StatusReasonDescription": "string",
        "Path": "string"
      }
    ],
    "StatusUpdateDateTime": "1970-01-01T00:00:00Z",
    "ExpectedExecutionDateTime": "1970-01-01T00:00:00Z",
    "ExpectedSettlementDateTime": "1970-01-01T00:00:00Z",
    "Refund": {
      "Account": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string"
      }
    },
    "Charges": [
      {
        "ChargeBearer": "BorneByCreditor",
        "Type": "UK.OBIE.CHAPSOut",
        "Amount": {
          "Amount": "string",
          "Currency": "str"
        }
      }
    ],
    "Initiation": {
      "DebtorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "CreditorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "CreditorPostalAddress": {
        "AddressType": "BIZZ",
        "Department": "string",
        "SubDepartment": "string",
        "StreetName": "string",
        "BuildingNumber": "string",
        "BuildingName": "string",
        "Floor": "string",
        "UnitNumber": "string",
        "Room": "string",
        "PostBox": "string",
        "TownLocationName": "string",
        "DistrictName": "string",
        "CareOf": "string",
        "PostCode": "string",
        "TownName": "string",
        "CountrySubDivision": "string",
        "Country": "string",
        "AddressLine": [
          "string"
        ]
      },
      "UltimateCreditor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "UltimateDebtor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "RemittanceInformation": {
        "Structured": [
          {
            "ReferredDocumentInformation": [
              {
                "Code": "CINV",
                "Issuer": "string",
                "Number": "string",
                "RelatedDate": "1970-01-01T00:00:00Z",
                "LineDetails": [
                  "string"
                ]
              }
            ],
            "ReferredDocumentAmount": "string",
            "CreditorReferenceInformation": {
              "Code": "DISP",
              "Issuer": "string",
              "Reference": "string"
            },
            "Invoicer": "string",
            "Invoicee": "string",
            "TaxRemittance": "string",
            "AdditionalRemittanceInformation": [
              "string"
            ]
          }
        ],
        "Unstructured": [
          "string"
        ]
      },
      "RegulatoryReporting": [
        {
          "DebitCreditReportingIndicator": "CRED",
          "Authority": {
            "Name": "string",
            "CountryCode": "string"
          },
          "Details": [
            {
              "Type": "string",
              "Date": "1970-01-01T00:00:00Z",
              "Country": "string",
              "Amount": {
                "Amount": "string",
                "Currency": "str"
              },
              "Information": [
                "string"
              ]
            }
          ]
        }
      ]
    },
    "Instruction": {
      "InstructionIdentification": "string",
      "EndToEndIdentification": "string",
      "RemittanceInformation": {
        "Structured": [
          {
            "ReferredDocumentInformation": [
              {
                "Code": "CINV",
                "Issuer": "string",
                "Number": "string",
                "RelatedDate": "1970-01-01T00:00:00Z",
                "LineDetails": [
                  "string"
                ]
              }
            ],
            "ReferredDocumentAmount": "string",
            "CreditorReferenceInformation": {
              "Code": "DISP",
              "Issuer": "string",
              "Reference": "string"
            },
            "Invoicer": "string",
            "Invoicee": "string",
            "TaxRemittance": "string",
            "AdditionalRemittanceInformation": [
              "string"
            ]
          }
        ],
        "Unstructured": [
          "string"
        ]
      },
      "LocalInstrument": "string",
      "InstructedAmount": {
        "Amount": "string",
        "Currency": "str"
      },
      "CreditorPostalAddress": {
        "AddressType": "BIZZ",
        "Department": "string",
        "SubDepartment": "string",
        "StreetName": "string",
        "BuildingNumber": "string",
        "BuildingName": "string",
        "Floor": "string",
        "UnitNumber": "string",
        "Room": "string",
        "PostBox": "string",
        "TownLocationName": "string",
        "DistrictName": "string",
        "CareOf": "string",
        "PostCode": "string",
        "TownName": "string",
        "CountrySubDivision": "string",
        "Country": "string",
        "AddressLine": [
          "string"
        ]
      },
      "CreditorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "UltimateCreditor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "SupplementaryData": {}
    },
    "DebtorAccount": {
      "SchemeName": "string",
      "Identification": "string",
      "Name": "string",
      "SecondaryIdentification": "string",
      "Proxy": {
        "Identification": "string",
        "Code": "TELE",
        "Type": "string"
      }
    }
  },
  "Risk": {
    "PaymentContextCode": "BillingGoodsAndServicesInAdvance",
    "MerchantCategoryCode": "stri",
    "MerchantCustomerIdentification": "string",
    "ContractPresentIndicator": true,
    "BeneficiaryPrepopulatedIndicator": true,
    "PaymentPurposeCode": "BKDF",
    "CategoryPurposeCode": "BONU",
    "BeneficiaryAccountType": "Business",
    "DeliveryAddress": {
      "AddressType": "BIZZ",
      "Department": "string",
      "SubDepartment": "string",
      "StreetName": "string",
      "BuildingNumber": "string",
      "BuildingName": "string",
      "Floor": "string",
      "UnitNumber": "string",
      "Room": "string",
      "PostBox": "string",
      "TownLocationName": "string",
      "DistrictName": "string",
      "CareOf": "string",
      "PostCode": "string",
      "TownName": "string",
      "CountrySubDivision": "string",
      "Country": "string",
      "AddressLine": [
        "string"
      ]
    }
  },
  "Links": {
    "Self": "http://example.com",
    "First": "http://example.com",
    "Prev": "http://example.com",
    "Next": "http://example.com",
    "Last": "http://example.com"
  },
  "Meta": {}
}
```

> 400 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

> 403 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

> 409 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

> 422 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

> 500 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

<h3 id="initiate-a-domestic-vrp-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Default response|[OBDomesticVRPResponse](#schemaobdomesticvrpresponse)|
|400|Bad Request|Bad request|[OBErrorResponse1](#schemaoberrorresponse1)|
|401|Unauthorized|Unauthorized|None|
|403|Forbidden|Forbidden|[OBErrorResponse1](#schemaoberrorresponse1)|
|405|Method Not Allowed|Method Not Allowed|None|
|406|Not Acceptable|Not Acceptable|None|
|409|Conflict|Conflict|[OBErrorResponse1](#schemaoberrorresponse1)|
|415|Unsupported Media Type|Unsupported Media Type|None|
|422|Unprocessable Entity|Duplicate Idempotency key|[OBErrorResponse1](#schemaoberrorresponse1)|
|429|Too Many Requests|Too Many Requests|None|
|500|Internal Server Error|Internal Server Error|[OBErrorResponse1](#schemaoberrorresponse1)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|201|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|201|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|201|RateLimit-Policy|string||TPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.<br><br>A non-empty list of Quota Policy Items. The Item value __MUST__ be a String.<br><br>Example:<br>`RateLimit-Policy: "default";q=100;w=10`<br><br>The **REQUIRED** "q" parameter indicates the quota allocated by this policy measured in quota units.<br><br>The **OPTIONAL** "w" parameter value conveys a time window.<br>|
|201|RateLimit|string||TPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.<br><br>A server uses the "RateLimit" response header field to communicate the current service limit for a quota policy for a particular partition key.<br><br>Example:<br>`RateLimit: "default";r=50;t=30`<br><br>The **REQUIRED** "r" parameter value conveys the remaining quota units for the identified policy.<br><br>The **OPTIONAL** "t" parameter value conveys the time window reset time for the identified policy.<br>|
|400|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|400|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|401|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|403|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|403|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|405|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|406|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|409|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|409|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|415|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|422|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|422|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|429|Retry-After|integer||Number in seconds to wait|
|429|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|500|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|500|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
TPPOAuth2Security ( Scopes: payments )
</aside>

## Get a Domestic VRP

<a id="opIddomesticVrpGet"></a>

> Code samples

```bash
curl http://localhost:8080/domestic-vrps/string \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /domestic-vrps/{DomesticVRPId}`

Enables a PISP to retrieve the status of a Domestic VRP transaction.

<h3 id="get-a-domestic-vrp-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|DomesticVRPId|path|string|true|DomesticVRPId|
|x-fapi-auth-date|header|string|false|The time when the PSU last logged in with the TPP. <br>All dates in the HTTP headers are represented as RFC 7231 Full Dates. An example is below: <br>Sun, 10 Sep 2017 19:43:31 UTC|
|x-fapi-customer-ip-address|header|string|false|The PSU's IP address if the PSU is currently logged in with the TPP.|
|x-fapi-interaction-id|header|string|false|An RFC4122 UID used as a correlation id.|
|Authorization|header|string|true|An Authorisation Token as per https://tools.ietf.org/html/rfc6750|
|x-customer-user-agent|header|string|false|Indicates the user-agent that the PSU is using.|
|x-client-id|header|string|false|Only used if an ASPSP requires the client ID in order to return rate limit headers. <br><br>TPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.<br><br>This header __must not__ be used for client authentication<br>|

> Example responses

> 200 Response

```json
{
  "Data": {
    "DomesticVRPId": "string",
    "ConsentId": "string",
    "CreationDateTime": "1970-01-01T00:00:00Z",
    "Status": "RCVD",
    "StatusReason": [
      {
        "StatusReasonCode": "ERIN",
        "StatusReasonDescription": "string",
        "Path": "string"
      }
    ],
    "StatusUpdateDateTime": "1970-01-01T00:00:00Z",
    "ExpectedExecutionDateTime": "1970-01-01T00:00:00Z",
    "ExpectedSettlementDateTime": "1970-01-01T00:00:00Z",
    "Refund": {
      "Account": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string"
      }
    },
    "Charges": [
      {
        "ChargeBearer": "BorneByCreditor",
        "Type": "UK.OBIE.CHAPSOut",
        "Amount": {
          "Amount": "string",
          "Currency": "str"
        }
      }
    ],
    "Initiation": {
      "DebtorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "CreditorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "CreditorPostalAddress": {
        "AddressType": "BIZZ",
        "Department": "string",
        "SubDepartment": "string",
        "StreetName": "string",
        "BuildingNumber": "string",
        "BuildingName": "string",
        "Floor": "string",
        "UnitNumber": "string",
        "Room": "string",
        "PostBox": "string",
        "TownLocationName": "string",
        "DistrictName": "string",
        "CareOf": "string",
        "PostCode": "string",
        "TownName": "string",
        "CountrySubDivision": "string",
        "Country": "string",
        "AddressLine": [
          "string"
        ]
      },
      "UltimateCreditor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "UltimateDebtor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "RemittanceInformation": {
        "Structured": [
          {
            "ReferredDocumentInformation": [
              {
                "Code": "CINV",
                "Issuer": "string",
                "Number": "string",
                "RelatedDate": "1970-01-01T00:00:00Z",
                "LineDetails": [
                  "string"
                ]
              }
            ],
            "ReferredDocumentAmount": "string",
            "CreditorReferenceInformation": {
              "Code": "DISP",
              "Issuer": "string",
              "Reference": "string"
            },
            "Invoicer": "string",
            "Invoicee": "string",
            "TaxRemittance": "string",
            "AdditionalRemittanceInformation": [
              "string"
            ]
          }
        ],
        "Unstructured": [
          "string"
        ]
      },
      "RegulatoryReporting": [
        {
          "DebitCreditReportingIndicator": "CRED",
          "Authority": {
            "Name": "string",
            "CountryCode": "string"
          },
          "Details": [
            {
              "Type": "string",
              "Date": "1970-01-01T00:00:00Z",
              "Country": "string",
              "Amount": {
                "Amount": "string",
                "Currency": "str"
              },
              "Information": [
                "string"
              ]
            }
          ]
        }
      ]
    },
    "Instruction": {
      "InstructionIdentification": "string",
      "EndToEndIdentification": "string",
      "RemittanceInformation": {
        "Structured": [
          {
            "ReferredDocumentInformation": [
              {
                "Code": "CINV",
                "Issuer": "string",
                "Number": "string",
                "RelatedDate": "1970-01-01T00:00:00Z",
                "LineDetails": [
                  "string"
                ]
              }
            ],
            "ReferredDocumentAmount": "string",
            "CreditorReferenceInformation": {
              "Code": "DISP",
              "Issuer": "string",
              "Reference": "string"
            },
            "Invoicer": "string",
            "Invoicee": "string",
            "TaxRemittance": "string",
            "AdditionalRemittanceInformation": [
              "string"
            ]
          }
        ],
        "Unstructured": [
          "string"
        ]
      },
      "LocalInstrument": "string",
      "InstructedAmount": {
        "Amount": "string",
        "Currency": "str"
      },
      "CreditorPostalAddress": {
        "AddressType": "BIZZ",
        "Department": "string",
        "SubDepartment": "string",
        "StreetName": "string",
        "BuildingNumber": "string",
        "BuildingName": "string",
        "Floor": "string",
        "UnitNumber": "string",
        "Room": "string",
        "PostBox": "string",
        "TownLocationName": "string",
        "DistrictName": "string",
        "CareOf": "string",
        "PostCode": "string",
        "TownName": "string",
        "CountrySubDivision": "string",
        "Country": "string",
        "AddressLine": [
          "string"
        ]
      },
      "CreditorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "UltimateCreditor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "SupplementaryData": {}
    },
    "DebtorAccount": {
      "SchemeName": "string",
      "Identification": "string",
      "Name": "string",
      "SecondaryIdentification": "string",
      "Proxy": {
        "Identification": "string",
        "Code": "TELE",
        "Type": "string"
      }
    }
  },
  "Risk": {
    "PaymentContextCode": "BillingGoodsAndServicesInAdvance",
    "MerchantCategoryCode": "stri",
    "MerchantCustomerIdentification": "string",
    "ContractPresentIndicator": true,
    "BeneficiaryPrepopulatedIndicator": true,
    "PaymentPurposeCode": "BKDF",
    "CategoryPurposeCode": "BONU",
    "BeneficiaryAccountType": "Business",
    "DeliveryAddress": {
      "AddressType": "BIZZ",
      "Department": "string",
      "SubDepartment": "string",
      "StreetName": "string",
      "BuildingNumber": "string",
      "BuildingName": "string",
      "Floor": "string",
      "UnitNumber": "string",
      "Room": "string",
      "PostBox": "string",
      "TownLocationName": "string",
      "DistrictName": "string",
      "CareOf": "string",
      "PostCode": "string",
      "TownName": "string",
      "CountrySubDivision": "string",
      "Country": "string",
      "AddressLine": [
        "string"
      ]
    }
  },
  "Links": {
    "Self": "http://example.com",
    "First": "http://example.com",
    "Prev": "http://example.com",
    "Next": "http://example.com",
    "Last": "http://example.com"
  },
  "Meta": {}
}
```

> 400 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

> 403 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

> 500 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

<h3 id="get-a-domestic-vrp-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Default response|[OBDomesticVRPResponse](#schemaobdomesticvrpresponse)|
|400|Bad Request|Bad request|[OBErrorResponse1](#schemaoberrorresponse1)|
|401|Unauthorized|Unauthorized|None|
|403|Forbidden|Forbidden|[OBErrorResponse1](#schemaoberrorresponse1)|
|405|Method Not Allowed|Method Not Allowed|None|
|406|Not Acceptable|Not Acceptable|None|
|415|Unsupported Media Type|Unsupported Media Type|None|
|429|Too Many Requests|Too Many Requests|None|
|500|Internal Server Error|Internal Server Error|[OBErrorResponse1](#schemaoberrorresponse1)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|200|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|200|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|200|RateLimit-Policy|string||TPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.<br><br>A non-empty list of Quota Policy Items. The Item value __MUST__ be a String.<br><br>Example:<br>`RateLimit-Policy: "default";q=100;w=10`<br><br>The **REQUIRED** "q" parameter indicates the quota allocated by this policy measured in quota units.<br><br>The **OPTIONAL** "w" parameter value conveys a time window.<br>|
|200|RateLimit|string||TPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.<br><br>A server uses the "RateLimit" response header field to communicate the current service limit for a quota policy for a particular partition key.<br><br>Example:<br>`RateLimit: "default";r=50;t=30`<br><br>The **REQUIRED** "r" parameter value conveys the remaining quota units for the identified policy.<br><br>The **OPTIONAL** "t" parameter value conveys the time window reset time for the identified policy.<br>|
|400|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|400|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|401|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|403|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|403|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|405|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|406|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|415|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|429|Retry-After|integer||Number in seconds to wait|
|429|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|500|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|500|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
TPPOAuth2Security ( Scopes: payments )
</aside>

## Get details of a Domestic VRP Payment

<a id="opIddomesticVrpPaymentDetailsGet"></a>

> Code samples

```bash
curl http://localhost:8080/domestic-vrps/string/payment-details \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /domestic-vrps/{DomesticVRPId}/payment-details`

Enables a PISP to retrieve detailed information on the status of a Domestic VRP transaction.

<h3 id="get-details-of-a-domestic-vrp-payment-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|DomesticVRPId|path|string|true|DomesticVRPId|
|x-fapi-auth-date|header|string|false|The time when the PSU last logged in with the TPP. <br>All dates in the HTTP headers are represented as RFC 7231 Full Dates. An example is below: <br>Sun, 10 Sep 2017 19:43:31 UTC|
|x-fapi-customer-ip-address|header|string|false|The PSU's IP address if the PSU is currently logged in with the TPP.|
|x-fapi-interaction-id|header|string|false|An RFC4122 UID used as a correlation id.|
|Authorization|header|string|true|An Authorisation Token as per https://tools.ietf.org/html/rfc6750|
|x-customer-user-agent|header|string|false|Indicates the user-agent that the PSU is using.|
|x-client-id|header|string|false|Only used if an ASPSP requires the client ID in order to return rate limit headers. <br><br>TPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.<br><br>This header __must not__ be used for client authentication<br>|

> Example responses

> 200 Response

```json
{
  "Data": {
    "PaymentStatus": [
      {
        "PaymentTransactionId": "string",
        "Status": "CANC",
        "StatusUpdateDateTime": "1970-01-01T00:00:00Z",
        "StatusDetail": {
          "LocalInstrument": "string",
          "Status": "CANC",
          "StatusReason": "string",
          "StatusReasonDescription": "string"
        }
      }
    ]
  }
}
```

> 400 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

> 403 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

> 500 Response

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

<h3 id="get-details-of-a-domestic-vrp-payment-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Default response|[OBDomesticVRPDetails](#schemaobdomesticvrpdetails)|
|400|Bad Request|Bad request|[OBErrorResponse1](#schemaoberrorresponse1)|
|401|Unauthorized|Unauthorized|None|
|403|Forbidden|Forbidden|[OBErrorResponse1](#schemaoberrorresponse1)|
|405|Method Not Allowed|Method Not Allowed|None|
|406|Not Acceptable|Not Acceptable|None|
|415|Unsupported Media Type|Unsupported Media Type|None|
|429|Too Many Requests|Too Many Requests|None|
|500|Internal Server Error|Internal Server Error|[OBErrorResponse1](#schemaoberrorresponse1)|

### Response Headers

|Status|Header|Type|Format|Description|
|---|---|---|---|---|
|200|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|200|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|200|RateLimit-Policy|string||TPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.<br><br>A non-empty list of Quota Policy Items. The Item value __MUST__ be a String.<br><br>Example:<br>`RateLimit-Policy: "default";q=100;w=10`<br><br>The **REQUIRED** "q" parameter indicates the quota allocated by this policy measured in quota units.<br><br>The **OPTIONAL** "w" parameter value conveys a time window.<br>|
|200|RateLimit|string||TPPs __must__ refer to ASPSP developer portals for further information on any rate limit policies, if the headers are supported and any additional requirements.<br><br>A server uses the "RateLimit" response header field to communicate the current service limit for a quota policy for a particular partition key.<br><br>Example:<br>`RateLimit: "default";r=50;t=30`<br><br>The **REQUIRED** "r" parameter value conveys the remaining quota units for the identified policy.<br><br>The **OPTIONAL** "t" parameter value conveys the time window reset time for the identified policy.<br>|
|400|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|400|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|401|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|403|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|403|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|
|405|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|406|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|415|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|429|Retry-After|integer||Number in seconds to wait|
|429|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|500|x-fapi-interaction-id|string||An RFC4122 UID used as a correlation id.|
|500|x-jws-signature|string||Header containing a detached JWS signature of the body of the payload.|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
TPPOAuth2Security ( Scopes: payments )
</aside>

# Schemas

<h2 id="tocS_OBDomesticRefundAccount1">OBDomesticRefundAccount1</h2>
<!-- backwards compatibility -->
<a id="schemaobdomesticrefundaccount1"></a>
<a id="schema_OBDomesticRefundAccount1"></a>
<a id="tocSobdomesticrefundaccount1"></a>
<a id="tocsobdomesticrefundaccount1"></a>

```json
{
  "Account": {
    "SchemeName": "string",
    "Identification": "string",
    "Name": "string",
    "SecondaryIdentification": "string"
  }
}
```

Unambiguous identification of the refund account to which a refund will be made as a result of the transaction.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|Account|object|true|none|Provides the details to identify an account.|

<h2 id="tocS_SecondaryIdentification">SecondaryIdentification</h2>
<!-- backwards compatibility -->
<a id="schemasecondaryidentification"></a>
<a id="schema_SecondaryIdentification"></a>
<a id="tocSsecondaryidentification"></a>
<a id="tocssecondaryidentification"></a>

```json
"string"
```

This is secondary identification of the account, as assigned by the account servicing institution. 
This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).

<h2 id="tocS_OBUltimateCreditor1">OBUltimateCreditor1</h2>
<!-- backwards compatibility -->
<a id="schemaobultimatecreditor1"></a>
<a id="schema_OBUltimateCreditor1"></a>
<a id="tocSobultimatecreditor1"></a>
<a id="tocsobultimatecreditor1"></a>

```json
{
  "Name": "string",
  "Identification": "string",
  "LEI": "IZ9Q00LZEVUKWCQY6X15",
  "SchemeName": "string",
  "PostalAddress": {
    "AddressType": "BIZZ",
    "Department": "string",
    "SubDepartment": "string",
    "StreetName": "string",
    "BuildingNumber": "string",
    "BuildingName": "string",
    "Floor": "string",
    "UnitNumber": "string",
    "Room": "string",
    "PostBox": "string",
    "TownLocationName": "string",
    "DistrictName": "string",
    "CareOf": "string",
    "PostCode": "string",
    "TownName": "string",
    "CountrySubDivision": "string",
    "Country": "string",
    "AddressLine": [
      "string"
    ]
  }
}
```

Ultimate party to which an amount of money is due.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|Name|string|false|none|Name by which a party is known and which is usually used to identify that party.|
|Identification|string|false|none|Identification assigned by an institution.|
|LEI|[LEI](#schemalei)|false|none|Legal entity identification as an alternate identification for a party. Legal Entity Identifier is a code allocated to a party as described in ISO 17442 "Financial Services - Legal Entity Identifier (LEI)".|
|SchemeName|[OBInternalAccountIdentification4Code](#schemaobinternalaccountidentification4code)|false|none|Name of the identification scheme, in a coded form as published in an external list. For a full list of values refer to `OBInternalAccountIdentification4Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)|
|PostalAddress|[OBPostalAddress7](#schemaobpostaladdress7)|false|none|Information that locates and identifies a specific address, as defined by postal services.|

<h2 id="tocS_OBUltimateDebtor1">OBUltimateDebtor1</h2>
<!-- backwards compatibility -->
<a id="schemaobultimatedebtor1"></a>
<a id="schema_OBUltimateDebtor1"></a>
<a id="tocSobultimatedebtor1"></a>
<a id="tocsobultimatedebtor1"></a>

```json
{
  "Name": "string",
  "Identification": "string",
  "LEI": "IZ9Q00LZEVUKWCQY6X15",
  "SchemeName": "string",
  "PostalAddress": {
    "AddressType": "BIZZ",
    "Department": "string",
    "SubDepartment": "string",
    "StreetName": "string",
    "BuildingNumber": "string",
    "BuildingName": "string",
    "Floor": "string",
    "UnitNumber": "string",
    "Room": "string",
    "PostBox": "string",
    "TownLocationName": "string",
    "DistrictName": "string",
    "CareOf": "string",
    "PostCode": "string",
    "TownName": "string",
    "CountrySubDivision": "string",
    "Country": "string",
    "AddressLine": [
      "string"
    ]
  }
}
```

Ultimate party that owes an amount of money to the (ultimate) creditor.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|Name|string|false|none|Name by which a party is known and which is usually used to identify that party.|
|Identification|string|false|none|Identification assigned by an institution.|
|LEI|[LEI](#schemalei)|false|none|Legal entity identification as an alternate identification for a party. Legal Entity Identifier is a code allocated to a party as described in ISO 17442 "Financial Services - Legal Entity Identifier (LEI)".|
|SchemeName|[OBInternalAccountIdentification4Code](#schemaobinternalaccountidentification4code)|false|none|Name of the identification scheme, in a coded form as published in an external list. For a full list of values refer to `OBInternalAccountIdentification4Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)|
|PostalAddress|[OBPostalAddress7](#schemaobpostaladdress7)|false|none|Information that locates and identifies a specific address, as defined by postal services.|

<h2 id="tocS_OBBranchAndFinancialInstitutionIdentification6_0">OBBranchAndFinancialInstitutionIdentification6_0</h2>
<!-- backwards compatibility -->
<a id="schemaobbranchandfinancialinstitutionidentification6_0"></a>
<a id="schema_OBBranchAndFinancialInstitutionIdentification6_0"></a>
<a id="tocSobbranchandfinancialinstitutionidentification6_0"></a>
<a id="tocsobbranchandfinancialinstitutionidentification6_0"></a>

```json
{
  "SchemeName": "string",
  "Identification": "string",
  "Name": "string",
  "PostalAddress": {
    "AddressType": "BIZZ",
    "Department": "string",
    "SubDepartment": "string",
    "StreetName": "string",
    "BuildingNumber": "string",
    "BuildingName": "string",
    "Floor": "string",
    "UnitNumber": "string",
    "Room": "string",
    "PostBox": "string",
    "TownLocationName": "string",
    "DistrictName": "string",
    "CareOf": "string",
    "PostCode": "string",
    "TownName": "string",
    "CountrySubDivision": "string",
    "Country": "string",
    "AddressLine": [
      "string"
    ]
  },
  "LEI": "IZ9Q00LZEVUKWCQY6X15"
}
```

Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account. This is the servicer of the beneficiary account.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|SchemeName|[OBInternalFinancialInstitutionIdentification4Code](#schemaobinternalfinancialinstitutionidentification4code)|false|none|Name of the identification scheme, in a coded form as published in an external list.|
|Identification|[Identification_1](#schemaidentification_1)|false|none|Unique and unambiguous identification of the servicing institution.|
|Name|[Name_1](#schemaname_1)|false|none|Name by which an agent is known and which is usually used to identify that agent.|
|PostalAddress|[OBPostalAddress7](#schemaobpostaladdress7)|false|none|Information that locates and identifies a specific address, as defined by postal services.|
|LEI|[LEI](#schemalei)|false|none|Legal entity identification as an alternate identification for a party. Legal Entity Identifier is a code allocated to a party as described in ISO 17442 "Financial Services - Legal Entity Identifier (LEI)".|

<h2 id="tocS_LEI">LEI</h2>
<!-- backwards compatibility -->
<a id="schemalei"></a>
<a id="schema_LEI"></a>
<a id="tocSlei"></a>
<a id="tocslei"></a>

```json
"IZ9Q00LZEVUKWCQY6X15"
```

Legal entity identification as an alternate identification for a party. Legal Entity Identifier is a code allocated to a party as described in ISO 17442 "Financial Services - Legal Entity Identifier (LEI)".

<h2 id="tocS_Name_1">Name_1</h2>
<!-- backwards compatibility -->
<a id="schemaname_1"></a>
<a id="schema_Name_1"></a>
<a id="tocSname_1"></a>
<a id="tocsname_1"></a>

```json
"string"
```

Name by which an agent is known and which is usually used to identify that agent.

<h2 id="tocS_Identification_0">Identification_0</h2>
<!-- backwards compatibility -->
<a id="schemaidentification_0"></a>
<a id="schema_Identification_0"></a>
<a id="tocSidentification_0"></a>
<a id="tocsidentification_0"></a>

```json
"string"
```

Identification assigned by an institution to identify an account. This identification is known by the account owner.

<h2 id="tocS_Identification_1">Identification_1</h2>
<!-- backwards compatibility -->
<a id="schemaidentification_1"></a>
<a id="schema_Identification_1"></a>
<a id="tocSidentification_1"></a>
<a id="tocsidentification_1"></a>

```json
"string"
```

Unique and unambiguous identification of the servicing institution.

<h2 id="tocS_OBProxy1">OBProxy1</h2>
<!-- backwards compatibility -->
<a id="schemaobproxy1"></a>
<a id="schema_OBProxy1"></a>
<a id="tocSobproxy1"></a>
<a id="tocsobproxy1"></a>

```json
{
  "Identification": "string",
  "Code": "TELE",
  "Type": "string"
}
```

Specifies an alternate assumed name for the identification of the account.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|Identification|string|true|none|Identification used to indicate the account identification under another specified name.|
|Code|[ExternalProxyAccountType1Code](#schemaexternalproxyaccounttype1code)|true|none|Specifies the external proxy account type code, as published in the proxy account type external code set.<br /> For a full list of values see `ExternalProxyAccountType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)|
|Type|string|false|none|Type of the proxy identification.|

#### Enumerated Values

|Property|Value|
|---|---|
|Code|TELE|
|Code|EMAL|
|Code|DNAM|
|Code|CINC|
|Code|COTX|
|Code|COID|
|Code|CUST|
|Code|DRLC|
|Code|EIDN|
|Code|EWAL|
|Code|PVTX|
|Code|LEIC|
|Code|MBNO|
|Code|NIDN|
|Code|CCPT|
|Code|SHID|
|Code|SOSE|
|Code|TOKN|
|Code|UBIL|
|Code|VIPN|
|Code|BIID|

<h2 id="tocS_ExternalProxyAccountType1Code">ExternalProxyAccountType1Code</h2>
<!-- backwards compatibility -->
<a id="schemaexternalproxyaccounttype1code"></a>
<a id="schema_ExternalProxyAccountType1Code"></a>
<a id="tocSexternalproxyaccounttype1code"></a>
<a id="tocsexternalproxyaccounttype1code"></a>

```json
"TELE"
```

Specifies the external proxy account type code, as published in the proxy account type external code set.<br /> For a full list of values see `ExternalProxyAccountType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)

<h2 id="tocS_OBError1">OBError1</h2>
<!-- backwards compatibility -->
<a id="schemaoberror1"></a>
<a id="schema_OBError1"></a>
<a id="tocSoberror1"></a>
<a id="tocsoberror1"></a>

```json
{
  "ErrorCode": "U001",
  "Message": "string",
  "Path": "string",
  "Url": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|ErrorCode|[OBExternalStatusReason1Code](#schemaobexternalstatusreason1code)|true|none|Low level textual error code, for all enum values see `OBExternalStatusReason1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)|
|Message|string|false|none|A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'<br>OBL doesn't standardise this field|
|Path|string|false|none|Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency|
|Url|string|false|none|URL to help remediate the problem, or provide more information, or to API Reference, or help etc|

<h2 id="tocS_OBErrorResponse1">OBErrorResponse1</h2>
<!-- backwards compatibility -->
<a id="schemaoberrorresponse1"></a>
<a id="schema_OBErrorResponse1"></a>
<a id="tocSoberrorresponse1"></a>
<a id="tocsoberrorresponse1"></a>

```json
{
  "Id": "string",
  "Code": "400 BadRequest",
  "Message": "There is something wrong with the request parameters provided",
  "Errors": [
    {
      "ErrorCode": "U001",
      "Message": "string",
      "Path": "string",
      "Url": "string"
    }
  ]
}
```

An array of detail error codes, and messages, and URLs to documentation to help remediation.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|Id|string|false|none|A unique reference for the error instance, for audit purposes, in case of unknown/unclassified errors.|
|Code|string|false|none|Deprecated <br>High level textual error code, to help categorise the errors.|
|Message|string|false|none|Deprecated <br>Brief Error message|
|Errors|[[OBError1](#schemaoberror1)]|true|none|none|

<h2 id="tocS_OBExternalStatusReason1Code">OBExternalStatusReason1Code</h2>
<!-- backwards compatibility -->
<a id="schemaobexternalstatusreason1code"></a>
<a id="schema_OBExternalStatusReason1Code"></a>
<a id="tocSobexternalstatusreason1code"></a>
<a id="tocsobexternalstatusreason1code"></a>

```json
"U001"
```

Low level textual error code, for all enum values see `OBExternalStatusReason1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)

<h2 id="tocS_OBDomesticVRPConsentResponse">OBDomesticVRPConsentResponse</h2>
<!-- backwards compatibility -->
<a id="schemaobdomesticvrpconsentresponse"></a>
<a id="schema_OBDomesticVRPConsentResponse"></a>
<a id="tocSobdomesticvrpconsentresponse"></a>
<a id="tocsobdomesticvrpconsentresponse"></a>

```json
{
  "Data": {
    "ReadRefundAccount": "Yes",
    "ConsentId": "string",
    "CreationDateTime": "1970-01-01T00:00:00Z",
    "Status": "AWAU",
    "StatusReason": [
      {
        "StatusReasonCode": "ERIN",
        "StatusReasonDescription": "string",
        "Path": "string"
      }
    ],
    "StatusUpdateDateTime": "1970-01-01T00:00:00Z",
    "ControlParameters": {
      "ValidFromDateTime": "1970-01-01T00:00:00Z",
      "ValidToDateTime": "1970-01-01T00:00:00Z",
      "MaximumIndividualAmount": {
        "Amount": "string",
        "Currency": "str"
      },
      "PeriodicLimits": [
        {
          "PeriodType": "Day",
          "PeriodAlignment": "Consent",
          "Amount": "string",
          "Currency": "str"
        }
      ],
      "VRPType": [
        "string"
      ],
      "PSUAuthenticationMethods": [
        "string"
      ],
      "PSUInteractionTypes": [
        "InSession"
      ],
      "SupplementaryData": {}
    },
    "Initiation": {
      "DebtorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "CreditorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "CreditorPostalAddress": {
        "AddressType": "BIZZ",
        "Department": "string",
        "SubDepartment": "string",
        "StreetName": "string",
        "BuildingNumber": "string",
        "BuildingName": "string",
        "Floor": "string",
        "UnitNumber": "string",
        "Room": "string",
        "PostBox": "string",
        "TownLocationName": "string",
        "DistrictName": "string",
        "CareOf": "string",
        "PostCode": "string",
        "TownName": "string",
        "CountrySubDivision": "string",
        "Country": "string",
        "AddressLine": [
          "string"
        ]
      },
      "UltimateCreditor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "UltimateDebtor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "RemittanceInformation": {
        "Structured": [
          {
            "ReferredDocumentInformation": [
              {
                "Code": "CINV",
                "Issuer": "string",
                "Number": "string",
                "RelatedDate": "1970-01-01T00:00:00Z",
                "LineDetails": [
                  "string"
                ]
              }
            ],
            "ReferredDocumentAmount": "string",
            "CreditorReferenceInformation": {
              "Code": "DISP",
              "Issuer": "string",
              "Reference": "string"
            },
            "Invoicer": "string",
            "Invoicee": "string",
            "TaxRemittance": "string",
            "AdditionalRemittanceInformation": [
              "string"
            ]
          }
        ],
        "Unstructured": [
          "string"
        ]
      },
      "RegulatoryReporting": [
        {
          "DebitCreditReportingIndicator": "CRED",
          "Authority": {
            "Name": "string",
            "CountryCode": "string"
          },
          "Details": [
            {
              "Type": "string",
              "Date": "1970-01-01T00:00:00Z",
              "Country": "string",
              "Amount": {
                "Amount": "string",
                "Currency": "str"
              },
              "Information": [
                "string"
              ]
            }
          ]
        }
      ]
    },
    "DebtorAccount": {
      "SchemeName": "string",
      "Identification": "string",
      "Name": "string",
      "SecondaryIdentification": "string",
      "Proxy": {
        "Identification": "string",
        "Code": "TELE",
        "Type": "string"
      }
    }
  },
  "Risk": {
    "PaymentContextCode": "BillingGoodsAndServicesInAdvance",
    "MerchantCategoryCode": "stri",
    "MerchantCustomerIdentification": "string",
    "ContractPresentIndicator": true,
    "BeneficiaryPrepopulatedIndicator": true,
    "PaymentPurposeCode": "BKDF",
    "CategoryPurposeCode": "BONU",
    "BeneficiaryAccountType": "Business",
    "DeliveryAddress": {
      "AddressType": "BIZZ",
      "Department": "string",
      "SubDepartment": "string",
      "StreetName": "string",
      "BuildingNumber": "string",
      "BuildingName": "string",
      "Floor": "string",
      "UnitNumber": "string",
      "Room": "string",
      "PostBox": "string",
      "TownLocationName": "string",
      "DistrictName": "string",
      "CareOf": "string",
      "PostCode": "string",
      "TownName": "string",
      "CountrySubDivision": "string",
      "Country": "string",
      "AddressLine": [
        "string"
      ]
    }
  },
  "Links": {
    "Self": "http://example.com",
    "First": "http://example.com",
    "Prev": "http://example.com",
    "Next": "http://example.com",
    "Last": "http://example.com"
  },
  "Meta": {}
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|Data|object|true|none|none|
|Risk|[OBRisk1](#schemaobrisk1)|true|none|The Risk section is sent by the initiating party to the ASPSP.<br>It is used to specify additional details for risk scoring for Payments.|
|Links|[Links](#schemalinks)|false|none|Links relevant to the payload|
|Meta|[Meta](#schemameta)|false|none|Meta Data relevant to the payload. At present no fields are used for VRP.|

<h2 id="tocS_OBInternalConsentStatus1Code">OBInternalConsentStatus1Code</h2>
<!-- backwards compatibility -->
<a id="schemaobinternalconsentstatus1code"></a>
<a id="schema_OBInternalConsentStatus1Code"></a>
<a id="tocSobinternalconsentstatus1code"></a>
<a id="tocsobinternalconsentstatus1code"></a>

```json
"AWAU"
```

Specifies the status of consent resource in code form. Only AWAU and RJCT can be returned on initial submission. For a full list of values see `OBInternalConsentStatus1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)

<h2 id="tocS_OBDomesticVRPConsentRequest">OBDomesticVRPConsentRequest</h2>
<!-- backwards compatibility -->
<a id="schemaobdomesticvrpconsentrequest"></a>
<a id="schema_OBDomesticVRPConsentRequest"></a>
<a id="tocSobdomesticvrpconsentrequest"></a>
<a id="tocsobdomesticvrpconsentrequest"></a>

```json
{
  "Data": {
    "ReadRefundAccount": "Yes",
    "ControlParameters": {
      "ValidFromDateTime": "1970-01-01T00:00:00Z",
      "ValidToDateTime": "1970-01-01T00:00:00Z",
      "MaximumIndividualAmount": {
        "Amount": "string",
        "Currency": "str"
      },
      "PeriodicLimits": [
        {
          "PeriodType": "Day",
          "PeriodAlignment": "Consent",
          "Amount": "string",
          "Currency": "str"
        }
      ],
      "VRPType": [
        "string"
      ],
      "PSUAuthenticationMethods": [
        "string"
      ],
      "PSUInteractionTypes": [
        "InSession"
      ],
      "SupplementaryData": {}
    },
    "Initiation": {
      "DebtorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "CreditorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "CreditorPostalAddress": {
        "AddressType": "BIZZ",
        "Department": "string",
        "SubDepartment": "string",
        "StreetName": "string",
        "BuildingNumber": "string",
        "BuildingName": "string",
        "Floor": "string",
        "UnitNumber": "string",
        "Room": "string",
        "PostBox": "string",
        "TownLocationName": "string",
        "DistrictName": "string",
        "CareOf": "string",
        "PostCode": "string",
        "TownName": "string",
        "CountrySubDivision": "string",
        "Country": "string",
        "AddressLine": [
          "string"
        ]
      },
      "UltimateCreditor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "UltimateDebtor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "RemittanceInformation": {
        "Structured": [
          {
            "ReferredDocumentInformation": [
              {
                "Code": "CINV",
                "Issuer": "string",
                "Number": "string",
                "RelatedDate": "1970-01-01T00:00:00Z",
                "LineDetails": [
                  "string"
                ]
              }
            ],
            "ReferredDocumentAmount": "string",
            "CreditorReferenceInformation": {
              "Code": "DISP",
              "Issuer": "string",
              "Reference": "string"
            },
            "Invoicer": "string",
            "Invoicee": "string",
            "TaxRemittance": "string",
            "AdditionalRemittanceInformation": [
              "string"
            ]
          }
        ],
        "Unstructured": [
          "string"
        ]
      },
      "RegulatoryReporting": [
        {
          "DebitCreditReportingIndicator": "CRED",
          "Authority": {
            "Name": "string",
            "CountryCode": "string"
          },
          "Details": [
            {
              "Type": "string",
              "Date": "1970-01-01T00:00:00Z",
              "Country": "string",
              "Amount": {
                "Amount": "string",
                "Currency": "str"
              },
              "Information": [
                "string"
              ]
            }
          ]
        }
      ]
    }
  },
  "Risk": {
    "PaymentContextCode": "BillingGoodsAndServicesInAdvance",
    "MerchantCategoryCode": "stri",
    "MerchantCustomerIdentification": "string",
    "ContractPresentIndicator": true,
    "BeneficiaryPrepopulatedIndicator": true,
    "PaymentPurposeCode": "BKDF",
    "CategoryPurposeCode": "BONU",
    "BeneficiaryAccountType": "Business",
    "DeliveryAddress": {
      "AddressType": "BIZZ",
      "Department": "string",
      "SubDepartment": "string",
      "StreetName": "string",
      "BuildingNumber": "string",
      "BuildingName": "string",
      "Floor": "string",
      "UnitNumber": "string",
      "Room": "string",
      "PostBox": "string",
      "TownLocationName": "string",
      "DistrictName": "string",
      "CareOf": "string",
      "PostCode": "string",
      "TownName": "string",
      "CountrySubDivision": "string",
      "Country": "string",
      "AddressLine": [
        "string"
      ]
    }
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|Data|object|true|none|none|
|Risk|[OBRisk1](#schemaobrisk1)|true|none|The Risk section is sent by the initiating party to the ASPSP.<br>It is used to specify additional details for risk scoring for Payments.|

<h2 id="tocS_OBDomesticVRPControlParameters">OBDomesticVRPControlParameters</h2>
<!-- backwards compatibility -->
<a id="schemaobdomesticvrpcontrolparameters"></a>
<a id="schema_OBDomesticVRPControlParameters"></a>
<a id="tocSobdomesticvrpcontrolparameters"></a>
<a id="tocsobdomesticvrpcontrolparameters"></a>

```json
{
  "ValidFromDateTime": "1970-01-01T00:00:00Z",
  "ValidToDateTime": "1970-01-01T00:00:00Z",
  "MaximumIndividualAmount": {
    "Amount": "string",
    "Currency": "str"
  },
  "PeriodicLimits": [
    {
      "PeriodType": "Day",
      "PeriodAlignment": "Consent",
      "Amount": "string",
      "Currency": "str"
    }
  ],
  "VRPType": [
    "string"
  ],
  "PSUAuthenticationMethods": [
    "string"
  ],
  "PSUInteractionTypes": [
    "InSession"
  ],
  "SupplementaryData": {}
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|ValidFromDateTime|string(date-time)|false|none|^ Start date time for which the consent remains valid.|
|ValidToDateTime|string(date-time)|false|none|^ End date time for which the consent remains valid.|
|MaximumIndividualAmount|[OBActiveOrHistoricCurrencyAndAmount](#schemaobactiveorhistoriccurrencyandamount)|true|none|none|
|PeriodicLimits|[object]|true|none|none|
|VRPType|[[OBVRPConsentType](#schemaobvrpconsenttype)]|true|none|^ The types of payments that can be made under this VRP consent. This can be used to indicate whether this includes sweeping payments or other ecommerce payments.|
|PSUAuthenticationMethods|[[OBVRPAuthenticationMethods](#schemaobvrpauthenticationmethods)]|true|none|^ Indicates that the PSU authentication methods supported.|
|PSUInteractionTypes|[[OBVRPInteractionTypes](#schemaobvrpinteractiontypes)]|false|none|Indicates interaction type, currently if customer is present or not present. If not provided the default is `OffSession` (the customer is not present) when the individual VRP payment is made.|
|SupplementaryData|object|false|none|^ Additional information that cannot be captured in the structured fields and/or any other specific block|

#### Enumerated Values

|Property|Value|
|---|---|
|PSUInteractionTypes|InSession|
|PSUInteractionTypes|OffSession|

<h2 id="tocS_OBDomesticVRPInitiation">OBDomesticVRPInitiation</h2>
<!-- backwards compatibility -->
<a id="schemaobdomesticvrpinitiation"></a>
<a id="schema_OBDomesticVRPInitiation"></a>
<a id="tocSobdomesticvrpinitiation"></a>
<a id="tocsobdomesticvrpinitiation"></a>

```json
{
  "DebtorAccount": {
    "SchemeName": "string",
    "Identification": "string",
    "Name": "string",
    "SecondaryIdentification": "string",
    "Proxy": {
      "Identification": "string",
      "Code": "TELE",
      "Type": "string"
    }
  },
  "CreditorAccount": {
    "SchemeName": "string",
    "Identification": "string",
    "Name": "string",
    "SecondaryIdentification": "string",
    "Proxy": {
      "Identification": "string",
      "Code": "TELE",
      "Type": "string"
    }
  },
  "CreditorPostalAddress": {
    "AddressType": "BIZZ",
    "Department": "string",
    "SubDepartment": "string",
    "StreetName": "string",
    "BuildingNumber": "string",
    "BuildingName": "string",
    "Floor": "string",
    "UnitNumber": "string",
    "Room": "string",
    "PostBox": "string",
    "TownLocationName": "string",
    "DistrictName": "string",
    "CareOf": "string",
    "PostCode": "string",
    "TownName": "string",
    "CountrySubDivision": "string",
    "Country": "string",
    "AddressLine": [
      "string"
    ]
  },
  "UltimateCreditor": {
    "Name": "string",
    "Identification": "string",
    "LEI": "IZ9Q00LZEVUKWCQY6X15",
    "SchemeName": "string",
    "PostalAddress": {
      "AddressType": "BIZZ",
      "Department": "string",
      "SubDepartment": "string",
      "StreetName": "string",
      "BuildingNumber": "string",
      "BuildingName": "string",
      "Floor": "string",
      "UnitNumber": "string",
      "Room": "string",
      "PostBox": "string",
      "TownLocationName": "string",
      "DistrictName": "string",
      "CareOf": "string",
      "PostCode": "string",
      "TownName": "string",
      "CountrySubDivision": "string",
      "Country": "string",
      "AddressLine": [
        "string"
      ]
    }
  },
  "UltimateDebtor": {
    "Name": "string",
    "Identification": "string",
    "LEI": "IZ9Q00LZEVUKWCQY6X15",
    "SchemeName": "string",
    "PostalAddress": {
      "AddressType": "BIZZ",
      "Department": "string",
      "SubDepartment": "string",
      "StreetName": "string",
      "BuildingNumber": "string",
      "BuildingName": "string",
      "Floor": "string",
      "UnitNumber": "string",
      "Room": "string",
      "PostBox": "string",
      "TownLocationName": "string",
      "DistrictName": "string",
      "CareOf": "string",
      "PostCode": "string",
      "TownName": "string",
      "CountrySubDivision": "string",
      "Country": "string",
      "AddressLine": [
        "string"
      ]
    }
  },
  "RemittanceInformation": {
    "Structured": [
      {
        "ReferredDocumentInformation": [
          {
            "Code": "CINV",
            "Issuer": "string",
            "Number": "string",
            "RelatedDate": "1970-01-01T00:00:00Z",
            "LineDetails": [
              "string"
            ]
          }
        ],
        "ReferredDocumentAmount": "string",
        "CreditorReferenceInformation": {
          "Code": "DISP",
          "Issuer": "string",
          "Reference": "string"
        },
        "Invoicer": "string",
        "Invoicee": "string",
        "TaxRemittance": "string",
        "AdditionalRemittanceInformation": [
          "string"
        ]
      }
    ],
    "Unstructured": [
      "string"
    ]
  },
  "RegulatoryReporting": [
    {
      "DebitCreditReportingIndicator": "CRED",
      "Authority": {
        "Name": "string",
        "CountryCode": "string"
      },
      "Details": [
        {
          "Type": "string",
          "Date": "1970-01-01T00:00:00Z",
          "Country": "string",
          "Amount": {
            "Amount": "string",
            "Currency": "str"
          },
          "Information": [
            "string"
          ]
        }
      ]
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|DebtorAccount|[OBCashAccountDebtorWithName](#schemaobcashaccountdebtorwithname)|false|none|none|
|CreditorAccount|[OBCashAccountCreditor3](#schemaobcashaccountcreditor3)|false|none|none|
|CreditorPostalAddress|[OBPostalAddress7](#schemaobpostaladdress7)|false|none|Information that locates and identifies a specific address, as defined by postal services.|
|UltimateCreditor|[OBUltimateCreditor1](#schemaobultimatecreditor1)|false|none|Ultimate party to which an amount of money is due.|
|UltimateDebtor|[OBUltimateDebtor1](#schemaobultimatedebtor1)|false|none|Ultimate party that owes an amount of money to the (ultimate) creditor.|
|RemittanceInformation|[OBRemittanceInformation2](#schemaobremittanceinformation2)|false|none|Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system|
|RegulatoryReporting|[[OBRegulatoryReporting1](#schemaobregulatoryreporting1)]|false|none|none|

<h2 id="tocS_OBCashAccountDebtorWithName">OBCashAccountDebtorWithName</h2>
<!-- backwards compatibility -->
<a id="schemaobcashaccountdebtorwithname"></a>
<a id="schema_OBCashAccountDebtorWithName"></a>
<a id="tocSobcashaccountdebtorwithname"></a>
<a id="tocsobcashaccountdebtorwithname"></a>

```json
{
  "SchemeName": "string",
  "Identification": "string",
  "Name": "string",
  "SecondaryIdentification": "string",
  "Proxy": {
    "Identification": "string",
    "Code": "TELE",
    "Type": "string"
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|SchemeName|[OBInternalAccountIdentification4Code](#schemaobinternalaccountidentification4code)|true|none|Name of the identification scheme, in a coded form as published in an external list. For a full list of values refer to `OBInternalAccountIdentification4Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)|
|Identification|string|true|none|^ Identification assigned by an institution to identify an account. This identification is known by the account owner.|
|Name|string|false|none|^ Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.|
|SecondaryIdentification|string|false|none|^ This is secondary identification of the account, as assigned by the account servicing institution.  This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination)|
|Proxy|[OBProxy1](#schemaobproxy1)|false|none|Specifies an alternate assumed name for the identification of the account.|

<h2 id="tocS_OBCashAccountCreditor3">OBCashAccountCreditor3</h2>
<!-- backwards compatibility -->
<a id="schemaobcashaccountcreditor3"></a>
<a id="schema_OBCashAccountCreditor3"></a>
<a id="tocSobcashaccountcreditor3"></a>
<a id="tocsobcashaccountcreditor3"></a>

```json
{
  "SchemeName": "string",
  "Identification": "string",
  "Name": "string",
  "SecondaryIdentification": "string",
  "Proxy": {
    "Identification": "string",
    "Code": "TELE",
    "Type": "string"
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|SchemeName|[OBInternalAccountIdentification4Code](#schemaobinternalaccountidentification4code)|true|none|Name of the identification scheme, in a coded form as published in an external list. For a full list of values refer to `OBInternalAccountIdentification4Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)|
|Identification|string|true|none|Identification assigned by an institution to identify an account. This identification is known by the account owner.|
|Name|string|true|none|Name of the account, as assigned by the account servicing institution.<br>Usage: the account name is the name or names of the account owner(s) represented at an account level.<br>The account name is not the product name or the nickname of the account.|
|SecondaryIdentification|string|false|none|This is secondary identification of the account, as assigned by the account servicing institution.<br>This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination)|
|Proxy|[OBProxy1](#schemaobproxy1)|false|none|Specifies an alternate assumed name for the identification of the account.|

<h2 id="tocS_OBBranchAndFinancialInstitutionIdentification6">OBBranchAndFinancialInstitutionIdentification6</h2>
<!-- backwards compatibility -->
<a id="schemaobbranchandfinancialinstitutionidentification6"></a>
<a id="schema_OBBranchAndFinancialInstitutionIdentification6"></a>
<a id="tocSobbranchandfinancialinstitutionidentification6"></a>
<a id="tocsobbranchandfinancialinstitutionidentification6"></a>

```json
{
  "SchemeName": "string",
  "Identification": "string",
  "Name": "string",
  "LEI": "IZ9Q00LZEVUKWCQY6X15",
  "PostalAddress": {
    "AddressType": "BIZZ",
    "Department": "string",
    "SubDepartment": "string",
    "StreetName": "string",
    "BuildingNumber": "string",
    "BuildingName": "string",
    "Floor": "string",
    "UnitNumber": "string",
    "Room": "string",
    "PostBox": "string",
    "TownLocationName": "string",
    "DistrictName": "string",
    "CareOf": "string",
    "PostCode": "string",
    "TownName": "string",
    "CountrySubDivision": "string",
    "Country": "string",
    "AddressLine": [
      "string"
    ]
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|SchemeName|[OBInternalFinancialInstitutionIdentification4Code](#schemaobinternalfinancialinstitutionidentification4code)|false|none|Name of the identification scheme, in a coded form as published in an external list.|
|Identification|string|false|none|^ Unique and unambiguous identification of a financial institution or a branch of a financial institution.|
|Name|string|false|none|^ Name by which an agent is known and which is usually used to identify that agent.|
|LEI|[LEI](#schemalei)|false|none|Legal entity identification as an alternate identification for a party. Legal Entity Identifier is a code allocated to a party as described in ISO 17442 "Financial Services - Legal Entity Identifier (LEI)".|
|PostalAddress|[OBPostalAddress7](#schemaobpostaladdress7)|false|none|Information that locates and identifies a specific address, as defined by postal services.|

<h2 id="tocS_OBDomesticVRPRequest">OBDomesticVRPRequest</h2>
<!-- backwards compatibility -->
<a id="schemaobdomesticvrprequest"></a>
<a id="schema_OBDomesticVRPRequest"></a>
<a id="tocSobdomesticvrprequest"></a>
<a id="tocsobdomesticvrprequest"></a>

```json
{
  "Data": {
    "ConsentId": "string",
    "PSUAuthenticationMethod": {},
    "PSUInteractionType": {},
    "VRPType": "string",
    "Initiation": {
      "DebtorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "CreditorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "CreditorPostalAddress": {
        "AddressType": "BIZZ",
        "Department": "string",
        "SubDepartment": "string",
        "StreetName": "string",
        "BuildingNumber": "string",
        "BuildingName": "string",
        "Floor": "string",
        "UnitNumber": "string",
        "Room": "string",
        "PostBox": "string",
        "TownLocationName": "string",
        "DistrictName": "string",
        "CareOf": "string",
        "PostCode": "string",
        "TownName": "string",
        "CountrySubDivision": "string",
        "Country": "string",
        "AddressLine": [
          "string"
        ]
      },
      "UltimateCreditor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "UltimateDebtor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "RemittanceInformation": {
        "Structured": [
          {
            "ReferredDocumentInformation": [
              {
                "Code": "CINV",
                "Issuer": "string",
                "Number": "string",
                "RelatedDate": "1970-01-01T00:00:00Z",
                "LineDetails": [
                  "string"
                ]
              }
            ],
            "ReferredDocumentAmount": "string",
            "CreditorReferenceInformation": {
              "Code": "DISP",
              "Issuer": "string",
              "Reference": "string"
            },
            "Invoicer": "string",
            "Invoicee": "string",
            "TaxRemittance": "string",
            "AdditionalRemittanceInformation": [
              "string"
            ]
          }
        ],
        "Unstructured": [
          "string"
        ]
      },
      "RegulatoryReporting": [
        {
          "DebitCreditReportingIndicator": "CRED",
          "Authority": {
            "Name": "string",
            "CountryCode": "string"
          },
          "Details": [
            {
              "Type": "string",
              "Date": "1970-01-01T00:00:00Z",
              "Country": "string",
              "Amount": {
                "Amount": "string",
                "Currency": "str"
              },
              "Information": [
                "string"
              ]
            }
          ]
        }
      ]
    },
    "Instruction": {
      "InstructionIdentification": "string",
      "EndToEndIdentification": "string",
      "RemittanceInformation": {
        "Structured": [
          {
            "ReferredDocumentInformation": [
              {
                "Code": "CINV",
                "Issuer": "string",
                "Number": "string",
                "RelatedDate": "1970-01-01T00:00:00Z",
                "LineDetails": [
                  "string"
                ]
              }
            ],
            "ReferredDocumentAmount": "string",
            "CreditorReferenceInformation": {
              "Code": "DISP",
              "Issuer": "string",
              "Reference": "string"
            },
            "Invoicer": "string",
            "Invoicee": "string",
            "TaxRemittance": "string",
            "AdditionalRemittanceInformation": [
              "string"
            ]
          }
        ],
        "Unstructured": [
          "string"
        ]
      },
      "LocalInstrument": "string",
      "InstructedAmount": {
        "Amount": "string",
        "Currency": "str"
      },
      "CreditorPostalAddress": {
        "AddressType": "BIZZ",
        "Department": "string",
        "SubDepartment": "string",
        "StreetName": "string",
        "BuildingNumber": "string",
        "BuildingName": "string",
        "Floor": "string",
        "UnitNumber": "string",
        "Room": "string",
        "PostBox": "string",
        "TownLocationName": "string",
        "DistrictName": "string",
        "CareOf": "string",
        "PostCode": "string",
        "TownName": "string",
        "CountrySubDivision": "string",
        "Country": "string",
        "AddressLine": [
          "string"
        ]
      },
      "CreditorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "UltimateCreditor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "SupplementaryData": {}
    }
  },
  "Risk": {
    "PaymentContextCode": "BillingGoodsAndServicesInAdvance",
    "MerchantCategoryCode": "stri",
    "MerchantCustomerIdentification": "string",
    "ContractPresentIndicator": true,
    "BeneficiaryPrepopulatedIndicator": true,
    "PaymentPurposeCode": "BKDF",
    "CategoryPurposeCode": "BONU",
    "BeneficiaryAccountType": "Business",
    "DeliveryAddress": {
      "AddressType": "BIZZ",
      "Department": "string",
      "SubDepartment": "string",
      "StreetName": "string",
      "BuildingNumber": "string",
      "BuildingName": "string",
      "Floor": "string",
      "UnitNumber": "string",
      "Room": "string",
      "PostBox": "string",
      "TownLocationName": "string",
      "DistrictName": "string",
      "CareOf": "string",
      "PostCode": "string",
      "TownName": "string",
      "CountrySubDivision": "string",
      "Country": "string",
      "AddressLine": [
        "string"
      ]
    }
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|Data|object|true|none|none|
|Risk|[OBRisk1](#schemaobrisk1)|true|none|The Risk section is sent by the initiating party to the ASPSP.<br>It is used to specify additional details for risk scoring for Payments.|

<h2 id="tocS_OBDomesticVRPResponse">OBDomesticVRPResponse</h2>
<!-- backwards compatibility -->
<a id="schemaobdomesticvrpresponse"></a>
<a id="schema_OBDomesticVRPResponse"></a>
<a id="tocSobdomesticvrpresponse"></a>
<a id="tocsobdomesticvrpresponse"></a>

```json
{
  "Data": {
    "DomesticVRPId": "string",
    "ConsentId": "string",
    "CreationDateTime": "1970-01-01T00:00:00Z",
    "Status": "RCVD",
    "StatusReason": [
      {
        "StatusReasonCode": "ERIN",
        "StatusReasonDescription": "string",
        "Path": "string"
      }
    ],
    "StatusUpdateDateTime": "1970-01-01T00:00:00Z",
    "ExpectedExecutionDateTime": "1970-01-01T00:00:00Z",
    "ExpectedSettlementDateTime": "1970-01-01T00:00:00Z",
    "Refund": {
      "Account": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string"
      }
    },
    "Charges": [
      {
        "ChargeBearer": "BorneByCreditor",
        "Type": "UK.OBIE.CHAPSOut",
        "Amount": {
          "Amount": "string",
          "Currency": "str"
        }
      }
    ],
    "Initiation": {
      "DebtorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "CreditorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "CreditorPostalAddress": {
        "AddressType": "BIZZ",
        "Department": "string",
        "SubDepartment": "string",
        "StreetName": "string",
        "BuildingNumber": "string",
        "BuildingName": "string",
        "Floor": "string",
        "UnitNumber": "string",
        "Room": "string",
        "PostBox": "string",
        "TownLocationName": "string",
        "DistrictName": "string",
        "CareOf": "string",
        "PostCode": "string",
        "TownName": "string",
        "CountrySubDivision": "string",
        "Country": "string",
        "AddressLine": [
          "string"
        ]
      },
      "UltimateCreditor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "UltimateDebtor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "RemittanceInformation": {
        "Structured": [
          {
            "ReferredDocumentInformation": [
              {
                "Code": "CINV",
                "Issuer": "string",
                "Number": "string",
                "RelatedDate": "1970-01-01T00:00:00Z",
                "LineDetails": [
                  "string"
                ]
              }
            ],
            "ReferredDocumentAmount": "string",
            "CreditorReferenceInformation": {
              "Code": "DISP",
              "Issuer": "string",
              "Reference": "string"
            },
            "Invoicer": "string",
            "Invoicee": "string",
            "TaxRemittance": "string",
            "AdditionalRemittanceInformation": [
              "string"
            ]
          }
        ],
        "Unstructured": [
          "string"
        ]
      },
      "RegulatoryReporting": [
        {
          "DebitCreditReportingIndicator": "CRED",
          "Authority": {
            "Name": "string",
            "CountryCode": "string"
          },
          "Details": [
            {
              "Type": "string",
              "Date": "1970-01-01T00:00:00Z",
              "Country": "string",
              "Amount": {
                "Amount": "string",
                "Currency": "str"
              },
              "Information": [
                "string"
              ]
            }
          ]
        }
      ]
    },
    "Instruction": {
      "InstructionIdentification": "string",
      "EndToEndIdentification": "string",
      "RemittanceInformation": {
        "Structured": [
          {
            "ReferredDocumentInformation": [
              {
                "Code": "CINV",
                "Issuer": "string",
                "Number": "string",
                "RelatedDate": "1970-01-01T00:00:00Z",
                "LineDetails": [
                  "string"
                ]
              }
            ],
            "ReferredDocumentAmount": "string",
            "CreditorReferenceInformation": {
              "Code": "DISP",
              "Issuer": "string",
              "Reference": "string"
            },
            "Invoicer": "string",
            "Invoicee": "string",
            "TaxRemittance": "string",
            "AdditionalRemittanceInformation": [
              "string"
            ]
          }
        ],
        "Unstructured": [
          "string"
        ]
      },
      "LocalInstrument": "string",
      "InstructedAmount": {
        "Amount": "string",
        "Currency": "str"
      },
      "CreditorPostalAddress": {
        "AddressType": "BIZZ",
        "Department": "string",
        "SubDepartment": "string",
        "StreetName": "string",
        "BuildingNumber": "string",
        "BuildingName": "string",
        "Floor": "string",
        "UnitNumber": "string",
        "Room": "string",
        "PostBox": "string",
        "TownLocationName": "string",
        "DistrictName": "string",
        "CareOf": "string",
        "PostCode": "string",
        "TownName": "string",
        "CountrySubDivision": "string",
        "Country": "string",
        "AddressLine": [
          "string"
        ]
      },
      "CreditorAccount": {
        "SchemeName": "string",
        "Identification": "string",
        "Name": "string",
        "SecondaryIdentification": "string",
        "Proxy": {
          "Identification": "string",
          "Code": "TELE",
          "Type": "string"
        }
      },
      "UltimateCreditor": {
        "Name": "string",
        "Identification": "string",
        "LEI": "IZ9Q00LZEVUKWCQY6X15",
        "SchemeName": "string",
        "PostalAddress": {
          "AddressType": "BIZZ",
          "Department": "string",
          "SubDepartment": "string",
          "StreetName": "string",
          "BuildingNumber": "string",
          "BuildingName": "string",
          "Floor": "string",
          "UnitNumber": "string",
          "Room": "string",
          "PostBox": "string",
          "TownLocationName": "string",
          "DistrictName": "string",
          "CareOf": "string",
          "PostCode": "string",
          "TownName": "string",
          "CountrySubDivision": "string",
          "Country": "string",
          "AddressLine": [
            "string"
          ]
        }
      },
      "SupplementaryData": {}
    },
    "DebtorAccount": {
      "SchemeName": "string",
      "Identification": "string",
      "Name": "string",
      "SecondaryIdentification": "string",
      "Proxy": {
        "Identification": "string",
        "Code": "TELE",
        "Type": "string"
      }
    }
  },
  "Risk": {
    "PaymentContextCode": "BillingGoodsAndServicesInAdvance",
    "MerchantCategoryCode": "stri",
    "MerchantCustomerIdentification": "string",
    "ContractPresentIndicator": true,
    "BeneficiaryPrepopulatedIndicator": true,
    "PaymentPurposeCode": "BKDF",
    "CategoryPurposeCode": "BONU",
    "BeneficiaryAccountType": "Business",
    "DeliveryAddress": {
      "AddressType": "BIZZ",
      "Department": "string",
      "SubDepartment": "string",
      "StreetName": "string",
      "BuildingNumber": "string",
      "BuildingName": "string",
      "Floor": "string",
      "UnitNumber": "string",
      "Room": "string",
      "PostBox": "string",
      "TownLocationName": "string",
      "DistrictName": "string",
      "CareOf": "string",
      "PostCode": "string",
      "TownName": "string",
      "CountrySubDivision": "string",
      "Country": "string",
      "AddressLine": [
        "string"
      ]
    }
  },
  "Links": {
    "Self": "http://example.com",
    "First": "http://example.com",
    "Prev": "http://example.com",
    "Next": "http://example.com",
    "Last": "http://example.com"
  },
  "Meta": {}
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|Data|object|true|none|`Data.Refund` only included in the response if `Data.ReadRefundAccount` is set to `Yes` in the consent.<br>|
|Risk|[OBRisk1](#schemaobrisk1)|true|none|The Risk section is sent by the initiating party to the ASPSP.<br>It is used to specify additional details for risk scoring for Payments.|
|Links|[Links](#schemalinks)|false|none|Links relevant to the payload|
|Meta|[Meta](#schemameta)|false|none|Meta Data relevant to the payload. At present no fields are used for VRP.|

<h2 id="tocS_OBDomesticVRPDetails">OBDomesticVRPDetails</h2>
<!-- backwards compatibility -->
<a id="schemaobdomesticvrpdetails"></a>
<a id="schema_OBDomesticVRPDetails"></a>
<a id="tocSobdomesticvrpdetails"></a>
<a id="tocsobdomesticvrpdetails"></a>

```json
{
  "Data": {
    "PaymentStatus": [
      {
        "PaymentTransactionId": "string",
        "Status": "CANC",
        "StatusUpdateDateTime": "1970-01-01T00:00:00Z",
        "StatusDetail": {
          "LocalInstrument": "string",
          "Status": "CANC",
          "StatusReason": "string",
          "StatusReasonDescription": "string"
        }
      }
    ]
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|Data|object|true|none|none|

<h2 id="tocS_OBVRPFundsConfirmationRequest">OBVRPFundsConfirmationRequest</h2>
<!-- backwards compatibility -->
<a id="schemaobvrpfundsconfirmationrequest"></a>
<a id="schema_OBVRPFundsConfirmationRequest"></a>
<a id="tocSobvrpfundsconfirmationrequest"></a>
<a id="tocsobvrpfundsconfirmationrequest"></a>

```json
{
  "Data": {
    "ConsentId": "string",
    "Reference": "string",
    "InstructedAmount": {
      "Amount": "string",
      "Currency": "str"
    }
  }
}
```

The OBVRPFundsConfirmationRequest object must be used to request funds availability for a specific amount in the Debtor Account included in the VRP consents.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|Data|object|true|none|none|

<h2 id="tocS_OBVRPFundsConfirmationResponse">OBVRPFundsConfirmationResponse</h2>
<!-- backwards compatibility -->
<a id="schemaobvrpfundsconfirmationresponse"></a>
<a id="schema_OBVRPFundsConfirmationResponse"></a>
<a id="tocSobvrpfundsconfirmationresponse"></a>
<a id="tocsobvrpfundsconfirmationresponse"></a>

```json
{
  "Data": {
    "FundsConfirmationId": "string",
    "ConsentId": "string",
    "CreationDateTime": "1970-01-01T00:00:00Z",
    "Reference": "string",
    "FundsAvailableResult": {
      "FundsAvailableDateTime": "1970-01-01T00:00:00Z",
      "FundsAvailable": "Available"
    },
    "InstructedAmount": {
      "Amount": "string",
      "Currency": "str"
    }
  }
}
```

The confirmation of funds response contains the result of a funds availability check.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|Data|object|true|none|none|

<h2 id="tocS_OBPAFundsAvailableResult1">OBPAFundsAvailableResult1</h2>
<!-- backwards compatibility -->
<a id="schemaobpafundsavailableresult1"></a>
<a id="schema_OBPAFundsAvailableResult1"></a>
<a id="tocSobpafundsavailableresult1"></a>
<a id="tocsobpafundsavailableresult1"></a>

```json
{
  "FundsAvailableDateTime": "1970-01-01T00:00:00Z",
  "FundsAvailable": "Available"
}
```

Availability result, clearly indicating the availability of funds given the Amount in the request.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|FundsAvailableDateTime|string(date-time)|true|none|Date and time at which the funds availability check was generated.|
|FundsAvailable|string|true|none|Availability result, clearly indicating the availability of funds given the Amount in the request.|

#### Enumerated Values

|Property|Value|
|---|---|
|FundsAvailable|Available|
|FundsAvailable|NotAvailable|

<h2 id="tocS_ExternalCategoryPurpose1Code">ExternalCategoryPurpose1Code</h2>
<!-- backwards compatibility -->
<a id="schemaexternalcategorypurpose1code"></a>
<a id="schema_ExternalCategoryPurpose1Code"></a>
<a id="tocSexternalcategorypurpose1code"></a>
<a id="tocsexternalcategorypurpose1code"></a>

```json
"BONU"
```

Enumeration of codes that outlines the type of purpose behind a transaction, payment or risk. For a full list of values refer to `ExternalCategoryPurpose1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)

<h2 id="tocS_OBCharge2">OBCharge2</h2>
<!-- backwards compatibility -->
<a id="schemaobcharge2"></a>
<a id="schema_OBCharge2"></a>
<a id="tocSobcharge2"></a>
<a id="tocsobcharge2"></a>

```json
{
  "ChargeBearer": "BorneByCreditor"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|ChargeBearer|[OBInternalChargeBearerType1Code](#schemaobinternalchargebearertype1code)|true|none|Specifies which party/parties will bear the charges associated with the processing of the payment transaction.|

#### Enumerated Values

|Property|Value|
|---|---|
|ChargeBearer|BorneByCreditor|
|ChargeBearer|BorneByDebtor|
|ChargeBearer|FollowingServiceLevel|
|ChargeBearer|Shared|

<h2 id="tocS_OBExternalStatus2Code">OBExternalStatus2Code</h2>
<!-- backwards compatibility -->
<a id="schemaobexternalstatus2code"></a>
<a id="schema_OBExternalStatus2Code"></a>
<a id="tocSobexternalstatus2code"></a>
<a id="tocsobexternalstatus2code"></a>

```json
"AUTH"
```

<h2 id="tocS_OBInternalChargeBearerType1Code">OBInternalChargeBearerType1Code</h2>
<!-- backwards compatibility -->
<a id="schemaobinternalchargebearertype1code"></a>
<a id="schema_OBInternalChargeBearerType1Code"></a>
<a id="tocSobinternalchargebearertype1code"></a>
<a id="tocsobinternalchargebearertype1code"></a>

```json
"BorneByCreditor"
```

Specifies which party/parties will bear the charges associated with the processing of the payment transaction.

<h2 id="tocS_OBDomesticVRPInstruction">OBDomesticVRPInstruction</h2>
<!-- backwards compatibility -->
<a id="schemaobdomesticvrpinstruction"></a>
<a id="schema_OBDomesticVRPInstruction"></a>
<a id="tocSobdomesticvrpinstruction"></a>
<a id="tocsobdomesticvrpinstruction"></a>

```json
{
  "InstructionIdentification": "string",
  "EndToEndIdentification": "string",
  "RemittanceInformation": {
    "Structured": [
      {
        "ReferredDocumentInformation": [
          {
            "Code": "CINV",
            "Issuer": "string",
            "Number": "string",
            "RelatedDate": "1970-01-01T00:00:00Z",
            "LineDetails": [
              "string"
            ]
          }
        ],
        "ReferredDocumentAmount": "string",
        "CreditorReferenceInformation": {
          "Code": "DISP",
          "Issuer": "string",
          "Reference": "string"
        },
        "Invoicer": "string",
        "Invoicee": "string",
        "TaxRemittance": "string",
        "AdditionalRemittanceInformation": [
          "string"
        ]
      }
    ],
    "Unstructured": [
      "string"
    ]
  },
  "LocalInstrument": "string",
  "InstructedAmount": {
    "Amount": "string",
    "Currency": "str"
  },
  "CreditorPostalAddress": {
    "AddressType": "BIZZ",
    "Department": "string",
    "SubDepartment": "string",
    "StreetName": "string",
    "BuildingNumber": "string",
    "BuildingName": "string",
    "Floor": "string",
    "UnitNumber": "string",
    "Room": "string",
    "PostBox": "string",
    "TownLocationName": "string",
    "DistrictName": "string",
    "CareOf": "string",
    "PostCode": "string",
    "TownName": "string",
    "CountrySubDivision": "string",
    "Country": "string",
    "AddressLine": [
      "string"
    ]
  },
  "CreditorAccount": {
    "SchemeName": "string",
    "Identification": "string",
    "Name": "string",
    "SecondaryIdentification": "string",
    "Proxy": {
      "Identification": "string",
      "Code": "TELE",
      "Type": "string"
    }
  },
  "UltimateCreditor": {
    "Name": "string",
    "Identification": "string",
    "LEI": "IZ9Q00LZEVUKWCQY6X15",
    "SchemeName": "string",
    "PostalAddress": {
      "AddressType": "BIZZ",
      "Department": "string",
      "SubDepartment": "string",
      "StreetName": "string",
      "BuildingNumber": "string",
      "BuildingName": "string",
      "Floor": "string",
      "UnitNumber": "string",
      "Room": "string",
      "PostBox": "string",
      "TownLocationName": "string",
      "DistrictName": "string",
      "CareOf": "string",
      "PostCode": "string",
      "TownName": "string",
      "CountrySubDivision": "string",
      "Country": "string",
      "AddressLine": [
        "string"
      ]
    }
  },
  "SupplementaryData": {}
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|InstructionIdentification|string|true|none|Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.<br>Usage: the instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction.<br>It can be included in several messages related to the instruction.|
|EndToEndIdentification|string|true|none|Unique identification assigned by the initiating party to unambiguously identify the transaction.<br>This identification is passed on, unchanged, throughout the entire end-to-end chain.<br>Usage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction.<br>It can be included in several messages related to the transaction.<br>OB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field|
|RemittanceInformation|[OBRemittanceInformation2](#schemaobremittanceinformation2)|false|none|Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system|
|LocalInstrument|[OBInternalLocalInstrument1Code](#schemaobinternallocalinstrument1code)|false|none|User community specific instrument.<br>Usage: This element is used to specify a local instrument, local clearing option and/or further qualify the service or service level.<br>For a full list of values refer to `OBInternalLocalInstrument1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)|
|InstructedAmount|[OBActiveOrHistoricCurrencyAndAmount](#schemaobactiveorhistoriccurrencyandamount)|true|none|none|
|CreditorPostalAddress|[OBPostalAddress7](#schemaobpostaladdress7)|false|none|Information that locates and identifies a specific address, as defined by postal services.|
|CreditorAccount|[OBCashAccountCreditor3](#schemaobcashaccountcreditor3)|true|none|none|
|UltimateCreditor|[OBUltimateCreditor1](#schemaobultimatecreditor1)|false|none|Ultimate party to which an amount of money is due.|
|SupplementaryData|object|false|none|Additional information that cannot be captured in the structured fields and/or any other specific block.<br>|

<h2 id="tocS_OBExternalCreditorReferenceType1Code">OBExternalCreditorReferenceType1Code</h2>
<!-- backwards compatibility -->
<a id="schemaobexternalcreditorreferencetype1code"></a>
<a id="schema_OBExternalCreditorReferenceType1Code"></a>
<a id="tocSobexternalcreditorreferencetype1code"></a>
<a id="tocsobexternalcreditorreferencetype1code"></a>

```json
"DISP"
```

Specifies the type of creditor reference as published in an external creditor reference type code set.
External code sets can be downloaded from www.iso20022.org.
*`DISP`-Document is a dispatch advice.
*`FXDR`-Document is a pre-agreed or pre-arranged foreign exchange transaction to which the payment transaction refers.
*`PUOR`-Document is a purchase order.
*`RPIN`-Document is a linked payment instruction to which the current payment instruction is related, for example, in a cover scenario.
*`RADM`-Document is a remittance advice sent separately from the current transaction.
*`SCOR`-Document is a structured communication reference provided by the creditor to identify the referred transaction.

<h2 id="tocS_ExternalDocumentType1Code">ExternalDocumentType1Code</h2>
<!-- backwards compatibility -->
<a id="schemaexternaldocumenttype1code"></a>
<a id="schema_ExternalDocumentType1Code"></a>
<a id="tocSexternaldocumenttype1code"></a>
<a id="tocsexternaldocumenttype1code"></a>

```json
"CINV"
```

Specifies the document type as published in an external document type code list. For a full list of values refer to `ExternalDocumentType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)

<h2 id="tocS_OBReferredDocumentInformation">OBReferredDocumentInformation</h2>
<!-- backwards compatibility -->
<a id="schemaobreferreddocumentinformation"></a>
<a id="schema_OBReferredDocumentInformation"></a>
<a id="tocSobreferreddocumentinformation"></a>
<a id="tocsobreferreddocumentinformation"></a>

```json
{
  "Code": "CINV",
  "Issuer": "string",
  "Number": "string",
  "RelatedDate": "1970-01-01T00:00:00Z",
  "LineDetails": [
    "string"
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|Code|[ExternalDocumentType1Code](#schemaexternaldocumenttype1code)|false|none|Specifies the document type as published in an external document type code list. For a full list of values refer to `ExternalDocumentType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)|
|Issuer|string|false|none|Identification of the issuer of the reference document type.|
|Number|string|false|none|Identification of the type specified for the referred document line.|
|RelatedDate|[ISODateTime](#schemaisodatetime)|false|none|Date associated with the referred document line.|
|LineDetails|[string]|false|none|Set of elements used to provide the content of the referred document line.|

#### Enumerated Values

|Property|Value|
|---|---|
|Code|CINV|
|Code|CNFA|
|Code|CONT|
|Code|CREN|
|Code|DEBN|
|Code|DISP|
|Code|DNFA|
|Code|HIRI|
|Code|INVS|
|Code|MSIN|
|Code|PROF|
|Code|PUOR|
|Code|QUOT|
|Code|SBIN|
|Code|SPRR|
|Code|TISH|
|Code|USAR|
|Code|AROI|
|Code|BOLD|
|Code|CMCN|
|Code|SOAC|
|Code|TSUT|
|Code|VCHR|

<h2 id="tocS_OBVRPRemittanceInformation">OBVRPRemittanceInformation</h2>
<!-- backwards compatibility -->
<a id="schemaobvrpremittanceinformation"></a>
<a id="schema_OBVRPRemittanceInformation"></a>
<a id="tocSobvrpremittanceinformation"></a>
<a id="tocsobvrpremittanceinformation"></a>

```json
{
  "Code": "CINV",
  "Issuer": "string",
  "Number": "string",
  "RelatedDate": "1970-01-01T00:00:00Z",
  "LineDetails": [
    "string"
  ]
}
```

Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|Code|[ExternalDocumentType1Code](#schemaexternaldocumenttype1code)|false|none|Specifies the document type as published in an external document type code list. For a full list of values refer to `ExternalDocumentType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)|
|Issuer|string|false|none|none|
|Number|string|false|none|none|
|RelatedDate|[ISODateTime](#schemaisodatetime)|false|none|All dates in the JSON payloads are represented in ISO 8601 date-time format. <br>All date-time fields in responses must include the timezone. An example is below:<br>2017-04-05T10:43:07+00:00|
|LineDetails|[string]|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|Code|CINV|
|Code|CNFA|
|Code|CONT|
|Code|CREN|
|Code|DEBN|
|Code|DISP|
|Code|DNFA|
|Code|HIRI|
|Code|INVS|
|Code|MSIN|
|Code|PROF|
|Code|PUOR|
|Code|QUOT|
|Code|SBIN|
|Code|SPRR|
|Code|TISH|
|Code|USAR|
|Code|AROI|
|Code|BOLD|
|Code|CMCN|
|Code|SOAC|
|Code|TSUT|
|Code|VCHR|

<h2 id="tocS_OBRemittanceInformation2">OBRemittanceInformation2</h2>
<!-- backwards compatibility -->
<a id="schemaobremittanceinformation2"></a>
<a id="schema_OBRemittanceInformation2"></a>
<a id="tocSobremittanceinformation2"></a>
<a id="tocsobremittanceinformation2"></a>

```json
{
  "Structured": [
    {
      "ReferredDocumentInformation": [
        {
          "Code": "CINV",
          "Issuer": "string",
          "Number": "string",
          "RelatedDate": "1970-01-01T00:00:00Z",
          "LineDetails": [
            "string"
          ]
        }
      ],
      "ReferredDocumentAmount": "string",
      "CreditorReferenceInformation": {
        "Code": "DISP",
        "Issuer": "string",
        "Reference": "string"
      },
      "Invoicer": "string",
      "Invoicee": "string",
      "TaxRemittance": "string",
      "AdditionalRemittanceInformation": [
        "string"
      ]
    }
  ],
  "Unstructured": [
    "string"
  ]
}
```

Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|Structured|[[OBRemittanceInformationStructured](#schemaobremittanceinformationstructured)]|false|none|none|
|Unstructured|[string]|false|none|Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.|

<h2 id="tocS_OBRemittanceInformationStructured">OBRemittanceInformationStructured</h2>
<!-- backwards compatibility -->
<a id="schemaobremittanceinformationstructured"></a>
<a id="schema_OBRemittanceInformationStructured"></a>
<a id="tocSobremittanceinformationstructured"></a>
<a id="tocsobremittanceinformationstructured"></a>

```json
{
  "ReferredDocumentInformation": [
    {
      "Code": "CINV",
      "Issuer": "string",
      "Number": "string",
      "RelatedDate": "1970-01-01T00:00:00Z",
      "LineDetails": [
        "string"
      ]
    }
  ],
  "ReferredDocumentAmount": "string",
  "CreditorReferenceInformation": {
    "Code": "DISP",
    "Issuer": "string",
    "Reference": "string"
  },
  "Invoicer": "string",
  "Invoicee": "string",
  "TaxRemittance": "string",
  "AdditionalRemittanceInformation": [
    "string"
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|ReferredDocumentInformation|[[OBReferredDocumentInformation](#schemaobreferreddocumentinformation)]|false|none|Provides the identification and the content of the referred document.|
|ReferredDocumentAmount|[OBActiveCurrencyAndAmount_SimpleType](#schemaobactivecurrencyandamount_simpletype)|false|none|A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.|
|CreditorReferenceInformation|object|false|none|Reference information provided by the creditor to allow the identification of the underlying documents.|
|Invoicer|string|false|none|Identification of the organisation issuing the invoice, when it is different from the creditor or ultimate creditor|
|Invoicee|string|false|none|Identification of the party to whom an invoice is issued, when it is different from the debtor or ultimate debtor.|
|TaxRemittance|string|false|none|none|
|AdditionalRemittanceInformation|[string]|false|none|none|

<h2 id="tocS_ExternalCreditorReferenceType1Code">ExternalCreditorReferenceType1Code</h2>
<!-- backwards compatibility -->
<a id="schemaexternalcreditorreferencetype1code"></a>
<a id="schema_ExternalCreditorReferenceType1Code"></a>
<a id="tocSexternalcreditorreferencetype1code"></a>
<a id="tocsexternalcreditorreferencetype1code"></a>

```json
"DISP"
```

Specifies the amount type, as published in an external referred amount code set. For a full list of values refer to `ExternalCreditorReferenceType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)

<h2 id="tocS_OBInternalAccountIdentification4Code">OBInternalAccountIdentification4Code</h2>
<!-- backwards compatibility -->
<a id="schemaobinternalaccountidentification4code"></a>
<a id="schema_OBInternalAccountIdentification4Code"></a>
<a id="tocSobinternalaccountidentification4code"></a>
<a id="tocsobinternalaccountidentification4code"></a>

```json
"string"
```

Name of the identification scheme, in a coded form as published in an external list. For a full list of values refer to `OBInternalAccountIdentification4Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)

<h2 id="tocS_OBInternalFinancialInstitutionIdentification4Code">OBInternalFinancialInstitutionIdentification4Code</h2>
<!-- backwards compatibility -->
<a id="schemaobinternalfinancialinstitutionidentification4code"></a>
<a id="schema_OBInternalFinancialInstitutionIdentification4Code"></a>
<a id="tocSobinternalfinancialinstitutionidentification4code"></a>
<a id="tocsobinternalfinancialinstitutionidentification4code"></a>

```json
"string"
```

Name of the identification scheme, in a coded form as published in an external list.

<h2 id="tocS_OBExternalAccountType1Code">OBExternalAccountType1Code</h2>
<!-- backwards compatibility -->
<a id="schemaobexternalaccounttype1code"></a>
<a id="schema_OBExternalAccountType1Code"></a>
<a id="tocSobexternalaccounttype1code"></a>
<a id="tocsobexternalaccounttype1code"></a>

```json
"Business"
```

Specifies the type of account (personal or business).

<h2 id="tocS_OBInternalExtendedAccountType1Code">OBInternalExtendedAccountType1Code</h2>
<!-- backwards compatibility -->
<a id="schemaobinternalextendedaccounttype1code"></a>
<a id="schema_OBInternalExtendedAccountType1Code"></a>
<a id="tocSobinternalextendedaccounttype1code"></a>
<a id="tocsobinternalextendedaccounttype1code"></a>

```json
"Business"
```

Specifies the extended type of account if known. For a full set of values refer to `OBInternalExtendedAccountType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)

<h2 id="tocS_OBInternalLocalInstrument1Code">OBInternalLocalInstrument1Code</h2>
<!-- backwards compatibility -->
<a id="schemaobinternallocalinstrument1code"></a>
<a id="schema_OBInternalLocalInstrument1Code"></a>
<a id="tocSobinternallocalinstrument1code"></a>
<a id="tocsobinternallocalinstrument1code"></a>

```json
"string"
```

User community specific instrument.
Usage: This element is used to specify a local instrument, local clearing option and/or further qualify the service or service level.
For a full list of values refer to `OBInternalLocalInstrument1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)

<h2 id="tocS_OBActiveOrHistoricCurrencyAndAmount">OBActiveOrHistoricCurrencyAndAmount</h2>
<!-- backwards compatibility -->
<a id="schemaobactiveorhistoriccurrencyandamount"></a>
<a id="schema_OBActiveOrHistoricCurrencyAndAmount"></a>
<a id="tocSobactiveorhistoriccurrencyandamount"></a>
<a id="tocsobactiveorhistoriccurrencyandamount"></a>

```json
{
  "Amount": "string",
  "Currency": "str"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|Amount|[OBActiveCurrencyAndAmount_SimpleType](#schemaobactivecurrencyandamount_simpletype)|true|none|A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.|
|Currency|[ActiveOrHistoricCurrencyCode](#schemaactiveorhistoriccurrencycode)|true|none|A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".|

<h2 id="tocS_ActiveOrHistoricCurrencyCode">ActiveOrHistoricCurrencyCode</h2>
<!-- backwards compatibility -->
<a id="schemaactiveorhistoriccurrencycode"></a>
<a id="schema_ActiveOrHistoricCurrencyCode"></a>
<a id="tocSactiveorhistoriccurrencycode"></a>
<a id="tocsactiveorhistoriccurrencycode"></a>

```json
"str"
```

A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".

<h2 id="tocS_OBActiveCurrencyAndAmount_SimpleType">OBActiveCurrencyAndAmount_SimpleType</h2>
<!-- backwards compatibility -->
<a id="schemaobactivecurrencyandamount_simpletype"></a>
<a id="schema_OBActiveCurrencyAndAmount_SimpleType"></a>
<a id="tocSobactivecurrencyandamount_simpletype"></a>
<a id="tocsobactivecurrencyandamount_simpletype"></a>

```json
"string"
```

A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.

<h2 id="tocS_OBInternalPaymentChargeType1Code">OBInternalPaymentChargeType1Code</h2>
<!-- backwards compatibility -->
<a id="schemaobinternalpaymentchargetype1code"></a>
<a id="schema_OBInternalPaymentChargeType1Code"></a>
<a id="tocSobinternalpaymentchargetype1code"></a>
<a id="tocsobinternalpaymentchargetype1code"></a>

```json
"UK.OBIE.CHAPSOut"
```

<h2 id="tocS_OBExternalPurpose1Code">OBExternalPurpose1Code</h2>
<!-- backwards compatibility -->
<a id="schemaobexternalpurpose1code"></a>
<a id="schema_OBExternalPurpose1Code"></a>
<a id="tocSobexternalpurpose1code"></a>
<a id="tocsobexternalpurpose1code"></a>

```json
"BKDF"
```

For a full set of values refer to `ExternalPurpose1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)

<h2 id="tocS_ISODateTime">ISODateTime</h2>
<!-- backwards compatibility -->
<a id="schemaisodatetime"></a>
<a id="schema_ISODateTime"></a>
<a id="tocSisodatetime"></a>
<a id="tocsisodatetime"></a>

```json
"1970-01-01T00:00:00Z"
```

All dates in the JSON payloads are represented in ISO 8601 date-time format. 
All date-time fields in responses must include the timezone. An example is below:
2017-04-05T10:43:07+00:00

<h2 id="tocS_OBPaymentStatusReason">OBPaymentStatusReason</h2>
<!-- backwards compatibility -->
<a id="schemaobpaymentstatusreason"></a>
<a id="schema_OBPaymentStatusReason"></a>
<a id="tocSobpaymentstatusreason"></a>
<a id="tocsobpaymentstatusreason"></a>

```json
{
  "StatusReasonCode": "ERIN",
  "StatusReasonDescription": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|StatusReasonCode|string|false|none|Specifies the status reason in a code form <br> For more information and enum values see `OBExternalStatusReason1Code [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)|
|StatusReasonDescription|string|false|none|Description supporting the StatusReasonCode.|

<h2 id="tocS_OBPostalAddress7">OBPostalAddress7</h2>
<!-- backwards compatibility -->
<a id="schemaobpostaladdress7"></a>
<a id="schema_OBPostalAddress7"></a>
<a id="tocSobpostaladdress7"></a>
<a id="tocsobpostaladdress7"></a>

```json
{
  "AddressType": "BIZZ",
  "Department": "string",
  "SubDepartment": "string",
  "StreetName": "string",
  "BuildingNumber": "string",
  "BuildingName": "string",
  "Floor": "string",
  "UnitNumber": "string",
  "Room": "string",
  "PostBox": "string",
  "TownLocationName": "string",
  "DistrictName": "string",
  "CareOf": "string",
  "PostCode": "string",
  "TownName": "string",
  "CountrySubDivision": "string",
  "Country": "string",
  "AddressLine": [
    "string"
  ]
}
```

Information that locates and identifies a specific address, as defined by postal services.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|AddressType|[OBAddressType2Code](#schemaobaddresstype2code)|false|none|Identifies the nature of the postal address. For a full set of codes see `OBAddressType2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).|
|Department|[Department](#schemadepartment)|false|none|Identification of a division of a large organisation or building.|
|SubDepartment|[SubDepartment](#schemasubdepartment)|false|none|Identification of a sub-division of a large organisation or building.|
|StreetName|[StreetName](#schemastreetname)|false|none|Name of a street or thoroughfare.|
|BuildingNumber|[BuildingNumber](#schemabuildingnumber)|false|none|Number that identifies the position of a building on a street.|
|BuildingName|[BuildingName](#schemabuildingname)|false|none|Name of a referenced building.|
|Floor|[Floor](#schemafloor)|false|none|Number that identifies the level within a building|
|UnitNumber|[UnitNumber](#schemaunitnumber)|false|none|Number that identifies the unit of a specific address .|
|Room|[Room](#schemaroom)|false|none|Information that locates and identifies a room to form part of an address|
|PostBox|[PostBox](#schemapostbox)|false|none|Information that locates and identifies a box in a post office assigned to a person or organization, where letters for them are kept until called for.|
|TownLocationName|[TownName](#schematownname)|false|none|Name of a built-up area, with defined boundaries, and a local government.|
|DistrictName|[DistrictName](#schemadistrictname)|false|none|Number that of the regional area, known as a district, which forms part of an address|
|CareOf|[CareOf](#schemacareof)|false|none|The 'care of' address is used whenever sending mail to a person or organisation who does not actually live or work at the address. They will receive the mail for the individual.|
|PostCode|[PostCode](#schemapostcode)|false|none|Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail.|
|TownName|[TownName](#schematownname)|false|none|Name of a built-up area, with defined boundaries, and a local government.|
|CountrySubDivision|[CountrySubDivision](#schemacountrysubdivision)|false|none|Identifies a subdivision of a country such as state, region, county.|
|Country|[CountryCode](#schemacountrycode)|false|none|Nation with its own government.|
|AddressLine|[string]|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|AddressType|BIZZ|
|AddressType|DLVY|
|AddressType|MLTO|
|AddressType|PBOX|
|AddressType|ADDR|
|AddressType|HOME|
|AddressType|CORR|
|AddressType|STAT|

<h2 id="tocS_OBAddressTypeCode">OBAddressTypeCode</h2>
<!-- backwards compatibility -->
<a id="schemaobaddresstypecode"></a>
<a id="schema_OBAddressTypeCode"></a>
<a id="tocSobaddresstypecode"></a>
<a id="tocsobaddresstypecode"></a>

```json
"Business"
```

Identifies the nature of the postal address.

<h2 id="tocS_OBAddressType2Code">OBAddressType2Code</h2>
<!-- backwards compatibility -->
<a id="schemaobaddresstype2code"></a>
<a id="schema_OBAddressType2Code"></a>
<a id="tocSobaddresstype2code"></a>
<a id="tocsobaddresstype2code"></a>

```json
"BIZZ"
```

Identifies the nature of the postal address. For a full set of codes see `OBAddressType2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).

<h2 id="tocS_OBRegulatoryAuthority2">OBRegulatoryAuthority2</h2>
<!-- backwards compatibility -->
<a id="schemaobregulatoryauthority2"></a>
<a id="schema_OBRegulatoryAuthority2"></a>
<a id="tocSobregulatoryauthority2"></a>
<a id="tocsobregulatoryauthority2"></a>

```json
{
  "Name": "string",
  "CountryCode": "string"
}
```

Entity requiring the regulatory reporting information.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|Name|string|false|none|Name of the entity requiring the regulatory reporting information.|
|CountryCode|[CountryCode](#schemacountrycode)|false|none|Country of the entity that requires the regulatory reporting information.|

<h2 id="tocS_OBRegulatoryReporting1">OBRegulatoryReporting1</h2>
<!-- backwards compatibility -->
<a id="schemaobregulatoryreporting1"></a>
<a id="schema_OBRegulatoryReporting1"></a>
<a id="tocSobregulatoryreporting1"></a>
<a id="tocsobregulatoryreporting1"></a>

```json
{
  "DebitCreditReportingIndicator": "CRED",
  "Authority": {
    "Name": "string",
    "CountryCode": "string"
  },
  "Details": [
    {
      "Type": "string",
      "Date": "1970-01-01T00:00:00Z",
      "Country": "string",
      "Amount": {
        "Amount": "string",
        "Currency": "str"
      },
      "Information": [
        "string"
      ]
    }
  ]
}
```

Information needed due to regulatory and statutory requirements

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|DebitCreditReportingIndicator|string|false|none|Identifies whether the regulatory reporting information applies to the debit side, to the credit side or to both debit and credit sides of the transaction. For a full list of values refer to `OBExternalRegulatoryReportingType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)|
|Authority|[OBRegulatoryAuthority2](#schemaobregulatoryauthority2)|false|none|Entity requiring the regulatory reporting information. |
|Details|[[OBStructuredRegulatoryReporting3](#schemaobstructuredregulatoryreporting3)]|false|none|Set of elements used to provide details on the regulatory reporting information.|

#### Enumerated Values

|Property|Value|
|---|---|
|DebitCreditReportingIndicator|CRED|
|DebitCreditReportingIndicator|DEBT|
|DebitCreditReportingIndicator|BOTH|

<h2 id="tocS_OBStatusReason">OBStatusReason</h2>
<!-- backwards compatibility -->
<a id="schemaobstatusreason"></a>
<a id="schema_OBStatusReason"></a>
<a id="tocSobstatusreason"></a>
<a id="tocsobstatusreason"></a>

```json
{
  "StatusReasonCode": "ERIN",
  "StatusReasonDescription": "string",
  "Path": "string"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|StatusReasonCode|string|false|none|Specifies the status reason in a code form. <br>For a full list of values refer to `OBExternalStatusReason1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)|
|StatusReasonDescription|string|false|none|Description supporting the StatusReasonCode.|
|Path|string|false|none|Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency|

<h2 id="tocS_OBStructuredRegulatoryReporting3">OBStructuredRegulatoryReporting3</h2>
<!-- backwards compatibility -->
<a id="schemaobstructuredregulatoryreporting3"></a>
<a id="schema_OBStructuredRegulatoryReporting3"></a>
<a id="tocSobstructuredregulatoryreporting3"></a>
<a id="tocsobstructuredregulatoryreporting3"></a>

```json
{
  "Type": "string",
  "Date": "1970-01-01T00:00:00Z",
  "Country": "string",
  "Amount": {
    "Amount": "string",
    "Currency": "str"
  },
  "Information": [
    "string"
  ]
}
```

Set of elements used to provide details on the regulatory reporting information.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|Type|string|false|none|Specifies the type of the information supplied in the regulatory reporting details|
|Date|[ISODateTime](#schemaisodatetime)|false|none|Date related to the specified type of regulatory reporting details.|
|Country|[CountryCode](#schemacountrycode)|false|none|Country related to the specified type of regulatory reporting details.|
|Amount|[OBActiveOrHistoricCurrencyAndAmount](#schemaobactiveorhistoriccurrencyandamount)|false|none|Amount of money to be reported for regulatory and statutory requirements.|
|Information|[string]|false|none|Additional details that cater for specific domestic regulatory requirements. |

<h2 id="tocS_Department">Department</h2>
<!-- backwards compatibility -->
<a id="schemadepartment"></a>
<a id="schema_Department"></a>
<a id="tocSdepartment"></a>
<a id="tocsdepartment"></a>

```json
"string"
```

Identification of a division of a large organisation or building.

<h2 id="tocS_SubDepartment">SubDepartment</h2>
<!-- backwards compatibility -->
<a id="schemasubdepartment"></a>
<a id="schema_SubDepartment"></a>
<a id="tocSsubdepartment"></a>
<a id="tocssubdepartment"></a>

```json
"string"
```

Identification of a sub-division of a large organisation or building.

<h2 id="tocS_StreetName">StreetName</h2>
<!-- backwards compatibility -->
<a id="schemastreetname"></a>
<a id="schema_StreetName"></a>
<a id="tocSstreetname"></a>
<a id="tocsstreetname"></a>

```json
"string"
```

Name of a street or thoroughfare.

<h2 id="tocS_BuildingName">BuildingName</h2>
<!-- backwards compatibility -->
<a id="schemabuildingname"></a>
<a id="schema_BuildingName"></a>
<a id="tocSbuildingname"></a>
<a id="tocsbuildingname"></a>

```json
"string"
```

Name of a referenced building.

<h2 id="tocS_BuildingNumber">BuildingNumber</h2>
<!-- backwards compatibility -->
<a id="schemabuildingnumber"></a>
<a id="schema_BuildingNumber"></a>
<a id="tocSbuildingnumber"></a>
<a id="tocsbuildingnumber"></a>

```json
"string"
```

Number that identifies the position of a building on a street.

<h2 id="tocS_CareOf">CareOf</h2>
<!-- backwards compatibility -->
<a id="schemacareof"></a>
<a id="schema_CareOf"></a>
<a id="tocScareof"></a>
<a id="tocscareof"></a>

```json
"string"
```

The 'care of' address is used whenever sending mail to a person or organisation who does not actually live or work at the address. They will receive the mail for the individual.

<h2 id="tocS_DistrictName">DistrictName</h2>
<!-- backwards compatibility -->
<a id="schemadistrictname"></a>
<a id="schema_DistrictName"></a>
<a id="tocSdistrictname"></a>
<a id="tocsdistrictname"></a>

```json
"string"
```

Number that of the regional area, known as a district, which forms part of an address

<h2 id="tocS_Floor">Floor</h2>
<!-- backwards compatibility -->
<a id="schemafloor"></a>
<a id="schema_Floor"></a>
<a id="tocSfloor"></a>
<a id="tocsfloor"></a>

```json
"string"
```

Number that identifies the level within a building

<h2 id="tocS_PostBox">PostBox</h2>
<!-- backwards compatibility -->
<a id="schemapostbox"></a>
<a id="schema_PostBox"></a>
<a id="tocSpostbox"></a>
<a id="tocspostbox"></a>

```json
"string"
```

Information that locates and identifies a box in a post office assigned to a person or organization, where letters for them are kept until called for.

<h2 id="tocS_PostCode">PostCode</h2>
<!-- backwards compatibility -->
<a id="schemapostcode"></a>
<a id="schema_PostCode"></a>
<a id="tocSpostcode"></a>
<a id="tocspostcode"></a>

```json
"string"
```

Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail.

<h2 id="tocS_Room">Room</h2>
<!-- backwards compatibility -->
<a id="schemaroom"></a>
<a id="schema_Room"></a>
<a id="tocSroom"></a>
<a id="tocsroom"></a>

```json
"string"
```

Information that locates and identifies a room to form part of an address

<h2 id="tocS_UnitNumber">UnitNumber</h2>
<!-- backwards compatibility -->
<a id="schemaunitnumber"></a>
<a id="schema_UnitNumber"></a>
<a id="tocSunitnumber"></a>
<a id="tocsunitnumber"></a>

```json
"string"
```

Number that identifies the unit of a specific address .

<h2 id="tocS_TownName">TownName</h2>
<!-- backwards compatibility -->
<a id="schematownname"></a>
<a id="schema_TownName"></a>
<a id="tocStownname"></a>
<a id="tocstownname"></a>

```json
"string"
```

Name of a built-up area, with defined boundaries, and a local government.

<h2 id="tocS_CountrySubDivision">CountrySubDivision</h2>
<!-- backwards compatibility -->
<a id="schemacountrysubdivision"></a>
<a id="schema_CountrySubDivision"></a>
<a id="tocScountrysubdivision"></a>
<a id="tocscountrysubdivision"></a>

```json
"string"
```

Identifies a subdivision of a country such as state, region, county.

<h2 id="tocS_CountryCode">CountryCode</h2>
<!-- backwards compatibility -->
<a id="schemacountrycode"></a>
<a id="schema_CountryCode"></a>
<a id="tocScountrycode"></a>
<a id="tocscountrycode"></a>

```json
"string"
```

Nation with its own government.

<h2 id="tocS_OBVRPStatusReasonCode">OBVRPStatusReasonCode</h2>
<!-- backwards compatibility -->
<a id="schemaobvrpstatusreasoncode"></a>
<a id="schema_OBVRPStatusReasonCode"></a>
<a id="tocSobvrpstatusreasoncode"></a>
<a id="tocsobvrpstatusreasoncode"></a>

```json
"string"
```

Reason Code provided for the status of a VRP. To be documented in the Developer Portal.

<h2 id="tocS_OBVRPConsentType">OBVRPConsentType</h2>
<!-- backwards compatibility -->
<a id="schemaobvrpconsenttype"></a>
<a id="schema_OBVRPConsentType"></a>
<a id="tocSobvrpconsenttype"></a>
<a id="tocsobvrpconsenttype"></a>

```json
"string"
```

<h2 id="tocS_OBVRPAuthenticationMethods">OBVRPAuthenticationMethods</h2>
<!-- backwards compatibility -->
<a id="schemaobvrpauthenticationmethods"></a>
<a id="schema_OBVRPAuthenticationMethods"></a>
<a id="tocSobvrpauthenticationmethods"></a>
<a id="tocsobvrpauthenticationmethods"></a>

```json
"string"
```

<h2 id="tocS_OBVRPInteractionTypes">OBVRPInteractionTypes</h2>
<!-- backwards compatibility -->
<a id="schemaobvrpinteractiontypes"></a>
<a id="schema_OBVRPInteractionTypes"></a>
<a id="tocSobvrpinteractiontypes"></a>
<a id="tocsobvrpinteractiontypes"></a>

```json
"InSession"
```

Indicates interaction type, currently if customer is present or not present. If not provided the default is `OffSession` (customer is not present) when the individual VRP payment is made.

<h2 id="tocS_OBRisk1">OBRisk1</h2>
<!-- backwards compatibility -->
<a id="schemaobrisk1"></a>
<a id="schema_OBRisk1"></a>
<a id="tocSobrisk1"></a>
<a id="tocsobrisk1"></a>

```json
{
  "PaymentContextCode": "BillingGoodsAndServicesInAdvance",
  "MerchantCategoryCode": "stri",
  "MerchantCustomerIdentification": "string",
  "ContractPresentIndicator": true,
  "BeneficiaryPrepopulatedIndicator": true,
  "PaymentPurposeCode": "BKDF",
  "CategoryPurposeCode": "BONU",
  "BeneficiaryAccountType": "Business",
  "DeliveryAddress": {
    "AddressType": "BIZZ",
    "Department": "string",
    "SubDepartment": "string",
    "StreetName": "string",
    "BuildingNumber": "string",
    "BuildingName": "string",
    "Floor": "string",
    "UnitNumber": "string",
    "Room": "string",
    "PostBox": "string",
    "TownLocationName": "string",
    "DistrictName": "string",
    "CareOf": "string",
    "PostCode": "string",
    "TownName": "string",
    "CountrySubDivision": "string",
    "Country": "string",
    "AddressLine": [
      "string"
    ]
  }
}
```

The Risk section is sent by the initiating party to the ASPSP.
It is used to specify additional details for risk scoring for Payments.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|PaymentContextCode|string|false|none|Specifies the payment context, for a full list of values refer to `OBInternalPaymentContext1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)<br><br>The following values are deprecated and can only be used to make a payment on an existing v3 consent which used one of the deprecated values and has been migrated to v4. They <u>**must not**</u> be used in a new consent. They may optionally be returned for a historical payment/consent migrated to v4:<br><br>* BillPayment - @deprecated<br>* EcommerceGoods - @deprecated<br>* EcommerceServices - @deprecated<br>* PartyToParty - @deprecated<br>* PispPayee - @deprecated<br>* Other - @deprecated<br>|
|MerchantCategoryCode|string|false|none|Category code conform to ISO 18245, related to the type of services or goods the merchant provides for the transaction.|
|MerchantCustomerIdentification|string|false|none|The unique customer identifier of the PSU with the merchant.|
|ContractPresentIndicator|boolean|false|none|Indicates if Payee has a contractual relationship with the PISP.|
|BeneficiaryPrepopulatedIndicator|boolean|false|none|Indicates if PISP has immutably prepopulated payment details in for the PSU.|
|PaymentPurposeCode|[OBExternalPurpose1Code](#schemaobexternalpurpose1code)|false|none|For a full set of values refer to `ExternalPurpose1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)|
|CategoryPurposeCode|[ExternalCategoryPurpose1Code](#schemaexternalcategorypurpose1code)|false|none|Enumeration of codes that outlines the type of purpose behind a transaction, payment or risk. For a full list of values refer to `ExternalCategoryPurpose1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)|
|BeneficiaryAccountType|[OBInternalExtendedAccountType1Code](#schemaobinternalextendedaccounttype1code)|false|none|Specifies the extended type of account if known. For a full set of values refer to `OBInternalExtendedAccountType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)|
|DeliveryAddress|[OBPostalAddress7](#schemaobpostaladdress7)|false|none|Information that locates and identifies a specific address, as defined by postal services.|

#### Enumerated Values

|Property|Value|
|---|---|
|PaymentContextCode|BillingGoodsAndServicesInAdvance|
|PaymentContextCode|BillingGoodsAndServicesInArrears|
|PaymentContextCode|EcommerceMerchantInitiatedPayment|
|PaymentContextCode|FaceToFacePointOfSale|
|PaymentContextCode|TransferToSelf|
|PaymentContextCode|TransferToThirdParty|
|PaymentContextCode|BillPayment|
|PaymentContextCode|EcommerceGoods|
|PaymentContextCode|EcommerceServices|
|PaymentContextCode|PartyToParty|
|PaymentContextCode|PispPayee|
|PaymentContextCode|Other|
|PaymentPurposeCode|BKDF|
|PaymentPurposeCode|BKFE|
|PaymentPurposeCode|BKFM|
|PaymentPurposeCode|BKIP|
|PaymentPurposeCode|BKPP|
|PaymentPurposeCode|CBLK|
|PaymentPurposeCode|CDCB|
|PaymentPurposeCode|CDCD|
|PaymentPurposeCode|CDCS|
|PaymentPurposeCode|CDDP|
|PaymentPurposeCode|CDOC|
|PaymentPurposeCode|CDQC|
|PaymentPurposeCode|ETUP|
|PaymentPurposeCode|FCOL|
|PaymentPurposeCode|MTUP|
|PaymentPurposeCode|ACCT|
|PaymentPurposeCode|CASH|
|PaymentPurposeCode|COLL|
|PaymentPurposeCode|CSDB|
|PaymentPurposeCode|DEPT|
|PaymentPurposeCode|INTC|
|PaymentPurposeCode|INTP|
|PaymentPurposeCode|LIMA|
|PaymentPurposeCode|NETT|
|PaymentPurposeCode|BFWD|
|PaymentPurposeCode|CCIR|
|PaymentPurposeCode|CCPC|
|PaymentPurposeCode|CCPM|
|PaymentPurposeCode|CCSM|
|PaymentPurposeCode|CRDS|
|PaymentPurposeCode|CRPR|
|PaymentPurposeCode|CRSP|
|PaymentPurposeCode|CRTL|
|PaymentPurposeCode|EQPT|
|PaymentPurposeCode|EQUS|
|PaymentPurposeCode|EXPT|
|PaymentPurposeCode|EXTD|
|PaymentPurposeCode|FIXI|
|PaymentPurposeCode|FWBC|
|PaymentPurposeCode|FWCC|
|PaymentPurposeCode|FWSB|
|PaymentPurposeCode|FWSC|
|PaymentPurposeCode|MARG|
|PaymentPurposeCode|MBSB|
|PaymentPurposeCode|MBSC|
|PaymentPurposeCode|MGCC|
|PaymentPurposeCode|MGSC|
|PaymentPurposeCode|OCCC|
|PaymentPurposeCode|OPBC|
|PaymentPurposeCode|OPCC|
|PaymentPurposeCode|OPSB|
|PaymentPurposeCode|OPSC|
|PaymentPurposeCode|OPTN|
|PaymentPurposeCode|OTCD|
|PaymentPurposeCode|REPO|
|PaymentPurposeCode|RPBC|
|PaymentPurposeCode|RPCC|
|PaymentPurposeCode|RPSB|
|PaymentPurposeCode|RPSC|
|PaymentPurposeCode|RVPO|
|PaymentPurposeCode|SBSC|
|PaymentPurposeCode|SCIE|
|PaymentPurposeCode|SCIR|
|PaymentPurposeCode|SCRP|
|PaymentPurposeCode|SHBC|
|PaymentPurposeCode|SHCC|
|PaymentPurposeCode|SHSL|
|PaymentPurposeCode|SLEB|
|PaymentPurposeCode|SLOA|
|PaymentPurposeCode|SWBC|
|PaymentPurposeCode|SWCC|
|PaymentPurposeCode|SWPT|
|PaymentPurposeCode|SWSB|
|PaymentPurposeCode|SWSC|
|PaymentPurposeCode|TBAS|
|PaymentPurposeCode|TBBC|
|PaymentPurposeCode|TBCC|
|PaymentPurposeCode|TRCP|
|PaymentPurposeCode|AGRT|
|PaymentPurposeCode|AREN|
|PaymentPurposeCode|BEXP|
|PaymentPurposeCode|BOCE|
|PaymentPurposeCode|COMC|
|PaymentPurposeCode|CPYR|
|PaymentPurposeCode|GDDS|
|PaymentPurposeCode|GDSV|
|PaymentPurposeCode|GSCB|
|PaymentPurposeCode|LICF|
|PaymentPurposeCode|MP2B|
|PaymentPurposeCode|POPE|
|PaymentPurposeCode|ROYA|
|PaymentPurposeCode|SCVE|
|PaymentPurposeCode|SERV|
|PaymentPurposeCode|SUBS|
|PaymentPurposeCode|SUPP|
|PaymentPurposeCode|TRAD|
|PaymentPurposeCode|CHAR|
|PaymentPurposeCode|COMT|
|PaymentPurposeCode|MP2P|
|PaymentPurposeCode|ECPG|
|PaymentPurposeCode|ECPR|
|PaymentPurposeCode|ECPU|
|PaymentPurposeCode|EPAY|
|PaymentPurposeCode|CLPR|
|PaymentPurposeCode|COMP|
|PaymentPurposeCode|DBTC|
|PaymentPurposeCode|GOVI|
|PaymentPurposeCode|HLRP|
|PaymentPurposeCode|HLST|
|PaymentPurposeCode|INPC|
|PaymentPurposeCode|INPR|
|PaymentPurposeCode|INSC|
|PaymentPurposeCode|INSU|
|PaymentPurposeCode|INTE|
|PaymentPurposeCode|LBRI|
|PaymentPurposeCode|LIFI|
|PaymentPurposeCode|LOAN|
|PaymentPurposeCode|LOAR|
|PaymentPurposeCode|PENO|
|PaymentPurposeCode|PPTI|
|PaymentPurposeCode|RELG|
|PaymentPurposeCode|RINP|
|PaymentPurposeCode|TRFD|
|PaymentPurposeCode|FORW|
|PaymentPurposeCode|FXNT|
|PaymentPurposeCode|ADMG|
|PaymentPurposeCode|ADVA|
|PaymentPurposeCode|BCDM|
|PaymentPurposeCode|BCFG|
|PaymentPurposeCode|BLDM|
|PaymentPurposeCode|BNET|
|PaymentPurposeCode|CBFF|
|PaymentPurposeCode|CBFR|
|PaymentPurposeCode|CCRD|
|PaymentPurposeCode|CDBL|
|PaymentPurposeCode|CFEE|
|PaymentPurposeCode|CGDD|
|PaymentPurposeCode|CORT|
|PaymentPurposeCode|COST|
|PaymentPurposeCode|CPKC|
|PaymentPurposeCode|DCRD|
|PaymentPurposeCode|DSMT|
|PaymentPurposeCode|DVPM|
|PaymentPurposeCode|EDUC|
|PaymentPurposeCode|FACT|
|PaymentPurposeCode|FAND|
|PaymentPurposeCode|FCPM|
|PaymentPurposeCode|FEES|
|PaymentPurposeCode|GIFT|
|PaymentPurposeCode|GOVT|
|PaymentPurposeCode|ICCP|
|PaymentPurposeCode|IDCP|
|PaymentPurposeCode|IHRP|
|PaymentPurposeCode|INSM|
|PaymentPurposeCode|IVPT|
|PaymentPurposeCode|MCDM|
|PaymentPurposeCode|MCFG|
|PaymentPurposeCode|MSVC|
|PaymentPurposeCode|NOWS|
|PaymentPurposeCode|OCDM|
|PaymentPurposeCode|OCFG|
|PaymentPurposeCode|OFEE|
|PaymentPurposeCode|OTHR|
|PaymentPurposeCode|PADD|
|PaymentPurposeCode|PTSP|
|PaymentPurposeCode|RCKE|
|PaymentPurposeCode|RCPT|
|PaymentPurposeCode|REBT|
|PaymentPurposeCode|REFU|
|PaymentPurposeCode|RENT|
|PaymentPurposeCode|REOD|
|PaymentPurposeCode|RIMB|
|PaymentPurposeCode|RPNT|
|PaymentPurposeCode|RRBN|
|PaymentPurposeCode|RRCT|
|PaymentPurposeCode|RRTP|
|PaymentPurposeCode|RVPM|
|PaymentPurposeCode|SLPI|
|PaymentPurposeCode|SPLT|
|PaymentPurposeCode|STDY|
|PaymentPurposeCode|TBAN|
|PaymentPurposeCode|TBIL|
|PaymentPurposeCode|TCSC|
|PaymentPurposeCode|TELI|
|PaymentPurposeCode|TMPG|
|PaymentPurposeCode|TPRI|
|PaymentPurposeCode|TPRP|
|PaymentPurposeCode|TRNC|
|PaymentPurposeCode|TRVC|
|PaymentPurposeCode|WEBI|
|PaymentPurposeCode|IPAY|
|PaymentPurposeCode|IPCA|
|PaymentPurposeCode|IPDO|
|PaymentPurposeCode|IPEA|
|PaymentPurposeCode|IPEC|
|PaymentPurposeCode|IPEW|
|PaymentPurposeCode|IPPS|
|PaymentPurposeCode|IPRT|
|PaymentPurposeCode|IPU2|
|PaymentPurposeCode|IPUW|
|PaymentPurposeCode|ANNI|
|PaymentPurposeCode|CAFI|
|PaymentPurposeCode|CFDI|
|PaymentPurposeCode|CMDT|
|PaymentPurposeCode|DERI|
|PaymentPurposeCode|DIVD|
|PaymentPurposeCode|FREX|
|PaymentPurposeCode|HEDG|
|PaymentPurposeCode|INVS|
|PaymentPurposeCode|PRME|
|PaymentPurposeCode|SAVG|
|PaymentPurposeCode|SECU|
|PaymentPurposeCode|SEPI|
|PaymentPurposeCode|TREA|
|PaymentPurposeCode|UNIT|
|PaymentPurposeCode|FNET|
|PaymentPurposeCode|FUTR|
|PaymentPurposeCode|ANTS|
|PaymentPurposeCode|CVCF|
|PaymentPurposeCode|DMEQ|
|PaymentPurposeCode|DNTS|
|PaymentPurposeCode|HLTC|
|PaymentPurposeCode|HLTI|
|PaymentPurposeCode|HSPC|
|PaymentPurposeCode|ICRF|
|PaymentPurposeCode|LTCF|
|PaymentPurposeCode|MAFC|
|PaymentPurposeCode|MARF|
|PaymentPurposeCode|MDCS|
|PaymentPurposeCode|VIEW|
|PaymentPurposeCode|CDEP|
|PaymentPurposeCode|SWFP|
|PaymentPurposeCode|SWPP|
|PaymentPurposeCode|SWRS|
|PaymentPurposeCode|SWUF|
|PaymentPurposeCode|ADCS|
|PaymentPurposeCode|AEMP|
|PaymentPurposeCode|ALLW|
|PaymentPurposeCode|ALMY|
|PaymentPurposeCode|BBSC|
|PaymentPurposeCode|BECH|
|PaymentPurposeCode|BENE|
|PaymentPurposeCode|BONU|
|PaymentPurposeCode|CCHD|
|PaymentPurposeCode|COMM|
|PaymentPurposeCode|CSLP|
|PaymentPurposeCode|GFRP|
|PaymentPurposeCode|GVEA|
|PaymentPurposeCode|GVEB|
|PaymentPurposeCode|GVEC|
|PaymentPurposeCode|GVED|
|PaymentPurposeCode|GWLT|
|PaymentPurposeCode|HREC|
|PaymentPurposeCode|PAYR|
|PaymentPurposeCode|PEFC|
|PaymentPurposeCode|PENS|
|PaymentPurposeCode|PRCP|
|PaymentPurposeCode|RHBS|
|PaymentPurposeCode|SALA|
|PaymentPurposeCode|SPSP|
|PaymentPurposeCode|SSBE|
|PaymentPurposeCode|LBIN|
|PaymentPurposeCode|LCOL|
|PaymentPurposeCode|LFEE|
|PaymentPurposeCode|LMEQ|
|PaymentPurposeCode|LMFI|
|PaymentPurposeCode|LMRK|
|PaymentPurposeCode|LREB|
|PaymentPurposeCode|LREV|
|PaymentPurposeCode|LSFL|
|PaymentPurposeCode|ESTX|
|PaymentPurposeCode|FWLV|
|PaymentPurposeCode|GSTX|
|PaymentPurposeCode|HSTX|
|PaymentPurposeCode|INTX|
|PaymentPurposeCode|NITX|
|PaymentPurposeCode|PTXP|
|PaymentPurposeCode|RDTX|
|PaymentPurposeCode|TAXS|
|PaymentPurposeCode|VATX|
|PaymentPurposeCode|WHLD|
|PaymentPurposeCode|TAXR|
|PaymentPurposeCode|B112|
|PaymentPurposeCode|BR12|
|PaymentPurposeCode|TLRF|
|PaymentPurposeCode|TLRR|
|PaymentPurposeCode|AIRB|
|PaymentPurposeCode|BUSB|
|PaymentPurposeCode|FERB|
|PaymentPurposeCode|RLWY|
|PaymentPurposeCode|TRPT|
|PaymentPurposeCode|CBTV|
|PaymentPurposeCode|ELEC|
|PaymentPurposeCode|ENRG|
|PaymentPurposeCode|GASB|
|PaymentPurposeCode|NWCH|
|PaymentPurposeCode|NWCM|
|PaymentPurposeCode|OTLC|
|PaymentPurposeCode|PHON|
|PaymentPurposeCode|UBIL|
|PaymentPurposeCode|WTER|
|PaymentPurposeCode|BOND|
|PaymentPurposeCode|CABD|
|PaymentPurposeCode|CAEQ|
|PaymentPurposeCode|CBCR|
|PaymentPurposeCode|DBCR|
|PaymentPurposeCode|DICL|
|PaymentPurposeCode|EQTS|
|PaymentPurposeCode|FLCR|
|PaymentPurposeCode|EFTC|
|PaymentPurposeCode|EFTD|
|PaymentPurposeCode|MOMA|
|PaymentPurposeCode|RAPI|
|PaymentPurposeCode|GAMB|
|PaymentPurposeCode|LOTT|
|PaymentPurposeCode|AMEX|
|PaymentPurposeCode|SASW|
|PaymentPurposeCode|AUCO|
|PaymentPurposeCode|PCOM|
|PaymentPurposeCode|PDEP|
|PaymentPurposeCode|PLDS|
|PaymentPurposeCode|PLRF|
|PaymentPurposeCode|GAFA|
|PaymentPurposeCode|GAHO|
|PaymentPurposeCode|CPEN|
|PaymentPurposeCode|DEPD|
|PaymentPurposeCode|RETL|
|PaymentPurposeCode|DEBT|
|PaymentPurposeCode|CRYP|
|CategoryPurposeCode|BONU|
|CategoryPurposeCode|CASH|
|CategoryPurposeCode|CBLK|
|CategoryPurposeCode|CCRD|
|CategoryPurposeCode|CGWV|
|CategoryPurposeCode|CIPC|
|CategoryPurposeCode|CONC|
|CategoryPurposeCode|CORT|
|CategoryPurposeCode|DCRD|
|CategoryPurposeCode|DIVI|
|CategoryPurposeCode|DVPM|
|CategoryPurposeCode|EPAY|
|CategoryPurposeCode|FCDT|
|CategoryPurposeCode|FCIN|
|CategoryPurposeCode|FCOL|
|CategoryPurposeCode|GOVT|
|CategoryPurposeCode|GP2P|
|CategoryPurposeCode|HEDG|
|CategoryPurposeCode|ICCP|
|CategoryPurposeCode|IDCP|
|CategoryPurposeCode|INTC|
|CategoryPurposeCode|INTE|
|CategoryPurposeCode|LBOX|
|CategoryPurposeCode|LOAN|
|CategoryPurposeCode|MP2B|
|CategoryPurposeCode|MP2P|
|CategoryPurposeCode|OTHR|
|CategoryPurposeCode|PENS|
|CategoryPurposeCode|RPRE|
|CategoryPurposeCode|RRCT|
|CategoryPurposeCode|RVPM|
|CategoryPurposeCode|SALA|
|CategoryPurposeCode|SECU|
|CategoryPurposeCode|SSBE|
|CategoryPurposeCode|SUPP|
|CategoryPurposeCode|SWEP|
|CategoryPurposeCode|TAXS|
|CategoryPurposeCode|TOPG|
|CategoryPurposeCode|TRAD|
|CategoryPurposeCode|TREA|
|CategoryPurposeCode|VATX|
|CategoryPurposeCode|VOST|
|CategoryPurposeCode|WHLD|
|CategoryPurposeCode|ZABA|
|BeneficiaryAccountType|Business|
|BeneficiaryAccountType|BusinessSavingsAccount|
|BeneficiaryAccountType|Charity|
|BeneficiaryAccountType|Collection|
|BeneficiaryAccountType|Corporate|
|BeneficiaryAccountType|Ewallet|
|BeneficiaryAccountType|Government|
|BeneficiaryAccountType|Investment|
|BeneficiaryAccountType|ISA|
|BeneficiaryAccountType|JointPersonal|
|BeneficiaryAccountType|Pension|
|BeneficiaryAccountType|Personal|
|BeneficiaryAccountType|PersonalSavingsAccount|
|BeneficiaryAccountType|Premier|
|BeneficiaryAccountType|Wealth|

<h2 id="tocS_Links">Links</h2>
<!-- backwards compatibility -->
<a id="schemalinks"></a>
<a id="schema_Links"></a>
<a id="tocSlinks"></a>
<a id="tocslinks"></a>

```json
{
  "Self": "http://example.com",
  "First": "http://example.com",
  "Prev": "http://example.com",
  "Next": "http://example.com",
  "Last": "http://example.com"
}
```

Links relevant to the payload

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|Self|string(uri)|true|none|none|
|First|string(uri)|false|none|none|
|Prev|string(uri)|false|none|none|
|Next|string(uri)|false|none|none|
|Last|string(uri)|false|none|none|

<h2 id="tocS_Meta">Meta</h2>
<!-- backwards compatibility -->
<a id="schemameta"></a>
<a id="schema_Meta"></a>
<a id="tocSmeta"></a>
<a id="tocsmeta"></a>

```json
{}
```

Meta Data relevant to the payload. At present no fields are used for VRP.

<h2 id="tocS_ExternalPaymentTransactionStatus1Code">ExternalPaymentTransactionStatus1Code</h2>
<!-- backwards compatibility -->
<a id="schemaexternalpaymenttransactionstatus1code"></a>
<a id="schema_ExternalPaymentTransactionStatus1Code"></a>
<a id="tocSexternalpaymenttransactionstatus1code"></a>
<a id="tocsexternalpaymenttransactionstatus1code"></a>

```json
"CANC"
```

The current status of the payment resource.

For a full list of values see `ExternalPaymentTransactionStatus1Code` in *OB_Internal_CodeSet* 
[here](https://github.com/OpenBankingUK/External_Internal_CodeSets)

<h2 id="tocS_ExternalPaymentTransactionStatus5Code">ExternalPaymentTransactionStatus5Code</h2>
<!-- backwards compatibility -->
<a id="schemaexternalpaymenttransactionstatus5code"></a>
<a id="schema_ExternalPaymentTransactionStatus5Code"></a>
<a id="tocSexternalpaymenttransactionstatus5code"></a>
<a id="tocsexternalpaymenttransactionstatus5code"></a>

```json
"RCVD"
```

Specifies the status of the payment information group. 

For a full list of values refer to `ExternalPaymentTransactionStatus5Code` in *OB_Internal_CodeSet* 
[here](https://github.com/OpenBankingUK/External_Internal_CodeSets).
