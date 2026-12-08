<h1 id="fire-financial-services-business-api">Fire Financial Services Business API v1.0</h1>

> Scroll down for code samples, example requests and responses. Select a language for code samples from the tabs above or the mobile navigation menu.

The fire.com API allows you to deeply integrate Business Account features into your application or back-office systems.

Base URLs:

* <a href="https://api.fire.com/business">https://api.fire.com/business</a> - Production Server

Email: <a href="mailto:api@fire.com">Fire API</a> 
Web: <a href="https://docs.fire.com">Fire API</a> 

# Authentication

- HTTP Authentication, scheme: bearer

<h1 id="fire-financial-services-business-api-authentication">Authentication</h1>

Access to the API is by Bearer Access Tokens.

## Authenticate with the API

<a id="opIdauthenticate"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/apps/accesstokens \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "clientId": "4ADFB67A-0F5B-4A9A-9D74-34437250045C",
    "refreshToken": "4ADFB67A-0F5B-4A9A-9D74-34437250045C",
    "nonce": 728345638475,
    "grantType": "AccessToken",
    "clientSecret": "4ADFB67A-0F5B-4A9A-9D74-34437250045C"
  }'
```

`POST /v1/apps/accesstokens`

This endpoint is needed to generate your access token. Access to the API is by Bearer Access Tokens. These are valid for 15 minutes. You can have multiple Access Tokens active at the same time if needed. See the [Guide to Authentication](/docs/authentication) for full details.

> Body parameter

```json
{
  "clientId": "4ADFB67A-0F5B-4A9A-9D74-34437250045C",
  "refreshToken": "4ADFB67A-0F5B-4A9A-9D74-34437250045C",
  "nonce": 728345638475,
  "grantType": "AccessToken",
  "clientSecret": "4ADFB67A-0F5B-4A9A-9D74-34437250045C"
}
```

<h3 id="authenticate-with-the-api-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[AuthenticationData](#schemaauthenticationdata)|true|Authentication data|
|» clientId|body|string|false|The Client ID for this API Application|
|» refreshToken|body|string|false|The Refresh Token for this API Application|
|» nonce|body|integer(int64)|false|A random non-repeating number used as a salt for the `clientSecret` below. The simplest nonce is a unix time.|
|» grantType|body|string|false|Always `AccessToken`. (This will change to `refresh_token` in a future release.)|
|» clientSecret|body|string|false|The SHA256 hash of the nonce above and the app’s Client Key. The Client Key will only be shown to you when you create the app, so don’t forget to save it somewhere safe. SECRET=( `/bin/echo -n $NONCE$CLIENT_KEY \| sha256sum` ).|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» grantType|AccessToken|

> Example responses

> 201 Response

```json
{
  "businessId": 248,
  "apiApplicationId": 433,
  "expiry": "2020-10-22T07:48:56.460Z",
  "permissions": [
    "PERM_BUSINESSES_GET_ACCOUNTS",
    "PERM_BUSINESSES_GET_ACCOUNT_TRANSACTIONS"
  ],
  "accessToken": "4ADFB67A-0F5B-4A9A-9D74-34437250045C"
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="authenticate-with-the-api-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Access token created|[AccessToken](#schemaaccesstoken)|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="authenticate-with-the-api-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="success">
This operation does not require authentication
</aside>

<h1 id="fire-financial-services-business-api-accounts">Accounts</h1>

Fire accounts are the equivalent of a bank account from bank.

## List accounts

<a id="opIdgetAccounts"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/accounts \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v1/accounts`

This endpoint returns all the accounts on your Fire profile. Ordered by Alias ascending. Can be paginated. You will need to enable PERM_BUSINESS_GET_ACCOUNTS to use this endpoint.

> Example responses

> 200 Response

```json
{
  "accounts": [
    {
      "ican": 42,
      "name": "Main Account",
      "colour": "ORANGE",
      "currency": {
        "code": "EUR",
        "description": "Euro"
      },
      "balance": 23950,
      "status": "LIVE",
      "cbic": "CPAYIE2D",
      "ciban": "IE54CPAY99119911111111",
      "cnsc": "232221",
      "ccan": "11111111",
      "defaultAccount": true,
      "directDebitsAllowed": false,
      "fopOnly": false
    }
  ]
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="list-accounts-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|An array of account objects.|Inline|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="list-accounts-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|accounts|[[Account](#schemaaccount)]|false|none|none|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Create a new Fire Account.

<a id="opIdaddAccount"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/accounts \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "accountName": "Operating Account",
    "currency": "EUR",
    "acceptFeesAndCharges": true
  }'
```

`POST /v1/accounts`

This endpoint will create a new Fire account on your profile. You will need to enable PERM_BUSINESS_POST_ACCOUNTS to use this endpoint.

**Please note there is a charge associated with creating a new account.**


> Body parameter

```json
{
  "accountName": "Operating Account",
  "currency": "EUR",
  "acceptFeesAndCharges": true
}
```

<h3 id="create-a-new-fire-account-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[NewAccount](#schemanewaccount)|true|Details of the new account|
|» accountName|body|string|false|Name to give the new account|
|» currency|body|string|false|The currency of the new account|
|» acceptFeesAndCharges|body|boolean|false|a field to indicate you accept the fee for a new account|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» currency|EUR|
|» currency|GBP|

> Example responses

> 201 Response

```json
{
  "ican": 42,
  "name": "Main Account",
  "colour": "ORANGE",
  "currency": {
    "code": "EUR",
    "description": "Euro"
  },
  "balance": 23950,
  "status": "LIVE",
  "cbic": "CPAYIE2D",
  "ciban": "IE54CPAY99119911111111",
  "cnsc": "232221",
  "ccan": "11111111",
  "defaultAccount": true,
  "directDebitsAllowed": false,
  "fopOnly": false
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="create-a-new-fire-account-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|The details of the new account|[Account](#schemaaccount)|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="create-a-new-fire-account-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## List accounts (V2)

<a id="opIdgetAccountsV2"></a>

> Code samples

```bash
curl https://api.fire.com/business/v2/accounts \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v2/accounts`

This endpoint returns all the accounts on your Fire profile. Ordered by Alias ascending. Can be paginated. You will need to enable PERM_BUSINESS_GET_ACCOUNTS to use this endpoint.

> Example responses

> 200 Response

```json
{
  "activities": [
    {
      "ican": 42,
      "name": "Main Account",
      "currency": "EUR",
      "balance": 23950,
      "status": "LIVE",
      "accountDetails": {
        "localDetails": {
          "nsc": "232221",
          "accountNumber": "86449007",
          "bic": "CPAYIE2D",
          "iban": "IE93CPAY99119986449007"
        },
        "internationalDetails": {
          "status": "NONE",
          "swiftCode": "TCCLGB2BXXX",
          "iban": "GB12TCCL1234567887654321"
        }
      },
      "defaultAccount": true,
      "directDebitsAllowed": false,
      "fopOnly": false
    }
  ]
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="list-accounts-v2-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|An array of account objects.|Inline|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="list-accounts-v2-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|activities|[[AccountV2](#schemaaccountv2)]|false|none|none|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Get details of an account (V2)

<a id="opIdgetAccountByIdV2"></a>

> Code samples

```bash
curl https://api.fire.com/business/v2/accounts/0 \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v2/accounts/{ican}`

This endpoint will return an array of information about the account. You can retrieve the details of a Fire Account by its `ican`. You will need to enable PERM_BUSINESS_GET_ACCOUNT to use this endpoint.

<h3 id="get-details-of-an-account-v2-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|ican|path|integer(int64)|true|none|

> Example responses

> 200 Response

```json
{
  "ican": 42,
  "name": "Main Account",
  "currency": "EUR",
  "balance": 23950,
  "status": "LIVE",
  "accountDetails": {
    "localDetails": {
      "nsc": "232221",
      "accountNumber": "86449007",
      "bic": "CPAYIE2D",
      "iban": "IE93CPAY99119986449007"
    },
    "internationalDetails": {
      "status": "NONE",
      "swiftCode": "TCCLGB2BXXX",
      "iban": "GB12TCCL1234567887654321"
    }
  },
  "defaultAccount": true,
  "directDebitsAllowed": false,
  "fopOnly": false
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="get-details-of-an-account-v2-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|An account information object.|[AccountV2](#schemaaccountv2)|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="get-details-of-an-account-v2-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Update account configuration

<a id="opIdupdateAccountConfig"></a>

> Code samples

```bash
curl https://api.fire.com/business/v2/accounts/12345 \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "accountName": "John Doe"
  }'
```

`PUT /v2/accounts/{ican}`

This endpoint changes the name associated with an account. You will need to enable PERM_BUSINESS_PUT_ACCOUNT to use this endpoint.

> Body parameter

```json
{
  "accountName": "John Doe"
}
```

<h3 id="update-account-configuration-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|ican|path|string|true|none|
|body|body|[AccountConfiguration](#schemaaccountconfiguration)|true|The name the account name should be changed to|
|» accountName|body|string|false|This is the name the account will be updated to.|

> Example responses

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="update-account-configuration-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|The account was updated.|None|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="update-account-configuration-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Request international account details

<a id="opIdrequestInternationalDetails"></a>

> Code samples

```bash
curl https://api.fire.com/business/v2/accounts/0/internationaldetails \
  -X PUT \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`PUT /v2/accounts/{ican}/internationaldetails`

This endpoint will request international account details to be added to your Fire account. You will need to enable PERM_BUSINESS_PUT_ACCOUNT_INTERNATIONALDETAILS to use this endpoint. Please note this feature is currently in pilot testing, and therefore only available to certain customers.

<h3 id="request-international-account-details-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|ican|path|integer(int64)|true|none|

> Example responses

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="request-international-account-details-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|No body is returned - “Status 204 No Content” signifies the call was successful. You will need to call 'Get details of an account' to view your international account details.|None|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="request-international-account-details-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Get activity

<a id="opIdgetActivities"></a>

> Code samples

```bash
curl https://api.fire.com/business/v2/activities \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v2/activities`

This endpoint will retrieve the details of all activity on your Fire Accounts. You will need to enable PERM_BUSINESS_GET_ACTIVITIES to use this endpoint.

> Example responses

> 200 Response

```json
{
  "activities": [
    {
      "id": 7448413,
      "userId": 3138,
      "type": "PAYMENT_MADE",
      "description": "You paid John Doe",
      "relatedIp": "“89.101.154.45”",
      "dateCreated": "“2024-09-10T09:40:54.190Z”"
    }
  ]
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="get-activity-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|An array of activity objects.|Inline|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="get-activity-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|activities|[[Activity](#schemaactivity)]|false|none|none|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Get details of an account

<a id="opIdgetAccountById"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/accounts/0 \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v1/accounts/{ican}`

This endpoint will return an array of information about the account. You can retrieve the details of a Fire Account by its `ican`. You will need to enable PERM_BUSINESS_GET_ACCOUNT to use this endpoint.

<h3 id="get-details-of-an-account-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|ican|path|integer(int64)|true|none|

> Example responses

> 200 Response

```json
{
  "ican": 42,
  "name": "Main Account",
  "colour": "ORANGE",
  "currency": {
    "code": "EUR",
    "description": "Euro"
  },
  "balance": 23950,
  "status": "LIVE",
  "cbic": "CPAYIE2D",
  "ciban": "IE54CPAY99119911111111",
  "cnsc": "232221",
  "ccan": "11111111",
  "defaultAccount": true,
  "directDebitsAllowed": false,
  "fopOnly": false
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="get-details-of-an-account-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|An account object.|[Account](#schemaaccount)|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="get-details-of-an-account-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

<h1 id="fire-financial-services-business-api-transactions">Transactions</h1>

There are many types of transactions. They are all represented by the same JSON object with a different txnType.

## List transactions for an account

<a id="opIdgetTransactionsByAccountIdv3"></a>

> Code samples

```bash
curl https://api.fire.com/business/v3/accounts/0/transactions \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v3/accounts/{ican}/transactions`

This endpoint will retrieve a list of transactions against an account. Initially, use the optional `limit`, `dateRangeFrom` and `dateRangeTo` query params to limit your query, then use the embedded `next` or `prev` links in the response to get newer or older pages. You will need to enable PERM_BUSINESS_GET_ACCOUNT_TRANSACTIONS to use this endpoint.


<h3 id="list-transactions-for-an-account-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|ican|path|integer(int64)|true|none|
|limit|query|integer(int64)|false|none|
|dateRangeFrom|query|integer(int64)|false|none|
|dateRangeTo|query|integer(int64)|false|none|
|startAfter|query|string|false|none|

> Example responses

> 200 Response

```json
{
  "links": [
    {
      "rel": "self",
      "href": "https://api.fire.com/business/v3/accounts/1/transactions?startAfter=eyJpY2F"
    }
  ],
  "content": [
    {
      "txnId": 30157,
      "refId": 26774,
      "ican": 1951,
      "currency": {
        "code": "EUR",
        "description": "Euro"
      },
      "amountBeforeCharges": 5000,
      "feeAmount": 0,
      "taxAmount": 0,
      "amountAfterCharges": 5000,
      "balance": 8500,
      "myRef": "Transfer to main account",
      "yourRef": "From John Smith",
      "date": "2021-04-13T11:06:32.437Z",
      "paymentRequestPublicCode": "1abcdefg",
      "card": {
        "cardId": 0,
        "provider": "string",
        "alias": "string",
        "maskedPan": "string",
        "embossCardName": "string",
        "embossBusinessName": "string",
        "expiryDate": "1970-01-01T00:00:00Z"
      },
      "type": "WITHDRAWAL",
      "dateAcknowledged": "2021-04-13T11:06:32.437Z",
      "fxTradeDetails": {
        "buyCurrency": "GBP",
        "sellCurrency": "EUR",
        "fixedSide": "SELL",
        "buyAmount": 359,
        "sellAmount": 500,
        "rate4d": 7180,
        "provider": "TCC"
      },
      "batchItemDetails": {
        "batchPublicUuid": "F2AF3F2B-4406-4199-B249-B354F2CC6019",
        "batchItemPublicUuid": "F2AF3F2B-4406-4199-B249-B354F2CC6019",
        "batchName": "Payroll 2022-11",
        "jobNumber": "2018-01-PR"
      },
      "directDebitDetails": {
        "directDebitUuid": "42de0705-e3f1-44fa-8c41-79973eb80eb2",
        "mandateUUid": "f171b143-e3eb-47de-85a6-1c1f1108c701",
        "originatorReference": "VODA-123456",
        "originatorName": "Vodafone PLC",
        "originatorAlias": "Three",
        "directDebitReference": "VODA-ABC453-1",
        "originatorLogoUrlSmall": "https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png",
        "originatorLogoUrlLarge": "https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png",
        "mandateReference": "CRZ-102190123",
        "mandateUuid": "28d627c3-1889-44c8-ae59-6f6b20239260"
      },
      "proprietarySchemeDetails": [
        {
          "type": "SCT",
          "data": "remittanceInfoUnstructured^FIRE440286865OD1|instructionId^O223151336499079"
        }
      ],
      "relatedParty": {
        "type": "FIRE_ACCOUNT",
        "account": {
          "id": 42,
          "alias": "Main Account",
          "bic": "CPAYIE2D",
          "iban": "IE54CPAY99119911111111",
          "nsc": "232221",
          "accountNumber": "11111111"
        }
      },
      "eventUuid": "42de0705-e3f1-44fa-8c41-79973eb80eb2"
    }
  ]
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="list-transactions-for-an-account-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|An array of transaction objects for the account with a count (`total`).|Inline|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="list-transactions-for-an-account-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|links|[object]|false|none|none|
|» rel|string|false|none|The relationship of this link to the current object - self, next, prev page.|
|» href|string|false|none|The URL of the linked page|
|content|[[Transaction](#schematransaction)]|false|none|none|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV3](#schemaapierrorv3)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV3](#schemaapierrorv3)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV3](#schemaapierrorv3)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

<h1 id="fire-financial-services-business-api-batch-payments">Batch Payments</h1>

The Fire API allows businesses to automate payments between their accounts or to third parties across the UK and Europe.

## List new payees in a batch

<a id="opIdgetNewPayeeBatch"></a>

> Code samples

```bash
curl https://api.fire.com/business/v2/batches/2DF456A-1234-5ABC-BAC0-C0CED23544F1/newpayees \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v2/batches/{batchUuid}/newpayees`

This endpoint will retrieve a list of details of batch items with new payees. You will need to enable PERM_BUSINESS_GET_BATCH_NEWPAYEES to use this endpoint.


<h3 id="list-new-payees-in-a-batch-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|batchUuid|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "total": 1,
  "items": [
    {
      "batchItemUuid": "F2AF3F2B-4406-4199-B249-B354F2CC6019",
      "status": "SUCCEEDED",
      "result": {
        "code": 510001,
        "message": "SUCCESS"
      },
      "dateCreated": "2021-04-04T10:48:53.540Z",
      "lastUpdated": "2021-04-04T10:48:53.540Z",
      "iban": "IE81AIBK96735642764123",
      "accountName": "John Doe",
      "accountHolderName": "John Doe"
    }
  ]
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="list-new-payees-in-a-batch-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|New Payee Object|[NewPayeesBatch](#schemanewpayeesbatch)|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="list-new-payees-in-a-batch-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## List all batches

<a id="opIdgetBatches"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/batches \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v1/batches`

This endpoint will return a list of batches with the specified types and statuses. You will need to enable PERM_BUSINESS_GET_BATCHES to use this endpoint.


<h3 id="list-all-batches-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|batchTypes|query|string|false|none|
|orderBy|query|string|false|none|
|order|query|string|false|none|
|offset|query|integer(int64)|false|none|
|limit|query|integer(int64)|false|none|

#### Enumerated Values

|Parameter|Value|
|---|---|
|batchTypes|INTERNAL_TRANSFER|
|batchTypes|BANK_TRANSFER|
|batchTypes|INTERNATIONAL_TRANSFER|
|batchTypes|NEW_PAYEE|
|orderBy|DATE|
|order|DESC|
|order|ASC|

> Example responses

> 200 Response

```json
{
  "total": 1,
  "batchRequests": [
    {
      "batchItemUuid": "F2AF3F2B-4406-4199-B249-B354F2CC6019",
      "type": "INTERNAL_TRANSFER",
      "status": "PENDING_APPROVAL",
      "sourceName": "Account Information Test",
      "batchName": "Test Batch",
      "jobNumber": "1234optional",
      "currency": "EUR",
      "numberOfItemsSubmitted": 1,
      "valueOfItemsSubmitted": 100,
      "numberOfItemsFailed": 1,
      "valueOfItemsFailed": 100,
      "numberOfItemsSucceeded": 0,
      "valueOfItemsSucceeded": 0,
      "lastUpdated": "2021-04-04T10:48:53.540Z",
      "dateCreated": "2021-04-04T10:48:53.540Z"
    }
  ]
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="list-all-batches-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|List all batches.|Inline|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="list-all-batches-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|total|integer(int64)|false|none|total number of batches returned|
|batchRequests|[[BatchRequest](#schemabatchrequest)]|false|none|none|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Create a new batch

<a id="opIdcreateBatchPayment"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/batches \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "type": "BANK_TRANSFER",
    "currency": "EUR",
    "batchName": "January 2018 Payroll",
    "jobNumber": "2022-01-PR",
    "callbackUrl": "https://my.webserver.com/cb/payroll",
    "isInstant": true
  }'
```

`POST /v1/batches`

This endpoint will create a new batch. This opens a new batch container to hold specific transaction types in a certain currency. You will need to enable PERM_BUSINESS_POST_BATCHES to use this endpoint.


> Body parameter

```json
{
  "type": "BANK_TRANSFER",
  "currency": "EUR",
  "batchName": "January 2018 Payroll",
  "jobNumber": "2022-01-PR",
  "callbackUrl": "https://my.webserver.com/cb/payroll",
  "isInstant": true
}
```

<h3 id="create-a-new-batch-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[NewBatch](#schemanewbatch)|true|Details of the batch payment|
|» type|body|string|false|The type of the batch - can be one of the listed 3|
|» currency|body|string|false|3 digit ISO code for the currency you wish to send - GBP, EUR, USD, CAD, etc...|
|» batchName|body|string|false|An optional name you give to the batch at creation time.|
|» jobNumber|body|string|false|An optional job number you can give to the batch to help link it to your own system.|
|» callbackUrl|body|string|false|An optional POST URL that all events for this batch will be sent to.|
|» isInstant|body|boolean|false|An optional field that allows you to choose if you want the batch items containined in the batch to be sent as SEPA INST payments. This is only available for EUR bank transfer batches.|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» type|BANK_TRANSFER|
|» type|INTERNAL_TRANSFER|
|» type|INTERNATIONAL_TRANSFER|

> Example responses

> 200 Response

```json
{
  "batchUuid": "F2AF3F2B-4406-4199-B249-B354F2CC6019"
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="create-a-new-batch-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Batch created successfully|[NewBatchResponse](#schemanewbatchresponse)|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="create-a-new-batch-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## List items for an internal transfer batch

<a id="opIdgetItemsBatchInternalTrasnfer"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/batches/4ADFB67A-0F5B-4A9A-9D74-34437250045C/internaltransfers \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v1/batches/{batchUuid}/internaltransfers`

This endpoint returns a paginated list of items in the specified batch. You will need to enable PERM_BUSINESS_GET_BATCH_INTERNALTRANSFERS to use this endpoint.

<h3 id="list-items-for-an-internal-transfer-batch-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|batchUuid|path|string|true|none|
|offset|query|integer(int64)|false|none|
|limit|query|integer(int64)|false|none|

> Example responses

> 200 Response

```json
{
  "total": 1,
  "items": [
    {
      "batchItemUuid": "F2AF3F2B-4406-4199-B249-B354F2CC6019",
      "status": "SUCCEEDED",
      "result": {
        "code": 500001,
        "message": "SUCCESS"
      },
      "dateCreated": "2021-04-04T10:48:53.540Z",
      "lastUpdated": "2021-04-04T10:48:53.540Z",
      "feeAmount": 0,
      "taxAmount": 0,
      "amountAfterCharges": 10000,
      "icanFrom": 2150,
      "icanTo": 1002,
      "amount": 10000,
      "ref": "Testing a transfer via batch",
      "refId": 123782
    }
  ]
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="list-items-for-an-internal-transfer-batch-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A fire.com list object of Batch Items (Internal transfers or Bank transfers).|Inline|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="list-items-for-an-internal-transfer-batch-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|total|integer(int64)|false|none|total number of batches returned|
|items|[[BatchItemInternalTransfer](#schemabatchiteminternaltransfer)]|false|none|none|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Add an internal transfer to a Batch

<a id="opIdaddInternalTransferBatchPayment"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/batches/4ADFB67A-0F5B-4A9A-9D74-34437250045C/internaltransfers \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "icanFrom": 2001,
    "icanTo": 3221,
    "amount": 10000,
    "ref": "Moving funds to Operating Account"
  }'
```

`POST /v1/batches/{batchUuid}/internaltransfers`

This endpoint will add an internal transfer payment to an existing batch. Simply specify the source account, destination account, amount and a reference. You will need to enable PERM_BUSINESS_POST_BATCH_INTERNALTRANSFERS to use this endpoint.

> Body parameter

```json
{
  "icanFrom": 2001,
  "icanTo": 3221,
  "amount": 10000,
  "ref": "Moving funds to Operating Account"
}
```

<h3 id="add-an-internal-transfer-to-a-batch-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|batchUuid|path|string|true|none|
|body|body|object|true|Details of the source account, destination account, amount and a reference.|
|» icanFrom|body|integer(int64)|false|The account ID for the fire.com account the funds are taken from|
|» icanTo|body|integer(int64)|false|The account ID for the fire.com account the funds are directed to|
|» amount|body|integer(int64)|false|The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).|
|» ref|body|string|false|The reference on the transaction|

> Example responses

> 200 Response

```json
{
  "batchItemUuid": "fba4a76a-ce51-4fc1-b562-98ec01299e4d"
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="add-an-internal-transfer-to-a-batch-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Batch payment added successfully. Note* Please use batchUuid when submitting a batch, not batchItemUuid.|[NewBatchItemResponse](#schemanewbatchitemresponse)|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="add-an-internal-transfer-to-a-batch-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## List items for a bank transfer batch

<a id="opIdgetItemsBatchBankTransfer"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/batches/4ADFB67A-0F5B-4A9A-9D74-34437250045C/banktransfers \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v1/batches/{batchUuid}/banktransfers`

This endpoint returns a paginated list of items in the specified batch. You will need to enable PERM_BUSINESS_GET_BATCH_BANKTRANSFERS to use this endpoint.

<h3 id="list-items-for-a-bank-transfer-batch-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|batchUuid|path|string|true|none|
|offset|query|integer(int64)|false|none|
|limit|query|integer(int64)|false|none|

> Example responses

> 200 Response

```json
{
  "total": 1,
  "items": [
    {
      "batchItemUuid": "F2AF3F2B-4406-4199-B249-B354F2CC6019",
      "status": "Submitted",
      "result": {
        "code": 500001,
        "message": "SUCCESS"
      },
      "dateCreated": "2021-04-04T10:48:53.540Z",
      "lastUpdated": "2021-04-04T10:48:53.540Z",
      "icanFrom": 2150,
      "amount": 10000,
      "myRef": "Testing a transfer via batch",
      "yourRef": "Testing a transfer via batch",
      "refId": 123782,
      "payeeType": "ACCOUNT_DETAILS",
      "payeeId": 1234567,
      "destIban": "IE63CPAYXXXXXXX792562",
      "destAccountHolderName": "John Doe",
      "payeeCheckStatus": "FULL_MATCH",
      "payeeCheckPartialMatchName": "John do"
    }
  ]
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="list-items-for-a-bank-transfer-batch-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A fire.com list object of Batch Items (Internal transfers or Bank transfers).|Inline|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="list-items-for-a-bank-transfer-batch-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|total|integer(int64)|false|none|total number of batches returned|
|items|[[BatchItemBankTransfer](#schemabatchitembanktransfer)]|false|none|none|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Add a bank transfer to a batch

<a id="opIdaddBankTransferBatchPayment"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/batches/4ADFB67A-0F5B-4A9A-9D74-34437250045C/banktransfers \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "icanFrom": 2001,
    "payeeId": 15002,
    "payeeType": "PAYEE_ID",
    "amount": 500,
    "myRef": "Payment to John Smith for Consultancy in device.",
    "yourRef": "ACME LTD - INV 23434"
  }'
```

`POST /v1/batches/{batchUuid}/banktransfers`

This endpoint will add a new bank transfer payment to a batch. There are two ways to process bank transfers - by Payee ID (**Mode 1**) or by Payee Account Details (**Mode 2**).

**Mode 1:** Use the payee IDs of existing approved payees set up against your account. These batches can be approved in the normal manner.

**Mode 2:** Use the account details of the payee. In the event that these details correspond to an existing approved payee, the batch can be approved as normal. If the account details are new, a batch of New Payees will automatically be created. This batch will need to be approved before the Payment batch can be approved. These payees will then exist as approved payees for future batches.
You will need to enable PERM_BUSINESS_POST_BATCH_BANKTRANSFERS to use this endpoint.


> Body parameter

```json
{
  "icanFrom": 2001,
  "payeeId": 15002,
  "payeeType": "PAYEE_ID",
  "amount": 500,
  "myRef": "Payment to John Smith for Consultancy in device.",
  "yourRef": "ACME LTD - INV 23434"
}
```

<h3 id="add-a-bank-transfer-to-a-batch-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|batchUuid|path|string|true|none|
|body|body|[BatchItemBankTransferMode1](#schemabatchitembanktransfermode1) \| [BatchItemBankTransferMode2](#schemabatchitembanktransfermode2)|true|Details of **Mode 1** & **Mode 2**.|
|» *oneOf*|body|[BatchItemBankTransferMode1](#schemabatchitembanktransfermode1)|false|none|
|» *oneOf*|body|[BatchItemBankTransferMode2](#schemabatchitembanktransfermode2)|false|none|

> Example responses

> 200 Response

```json
{
  "batchItemUuid": "fba4a76a-ce51-4fc1-b562-98ec01299e4d"
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="add-a-bank-transfer-to-a-batch-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Batch payment added successfully. **Note*** Please use batchUuid when submitting a batch, not batchItemUuid.|[NewBatchItemResponse](#schemanewbatchitemresponse)|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="add-a-bank-transfer-to-a-batch-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## List items for an international transfer batch

<a id="opIdgetItemsBatchInternationalTransfer"></a>

> Code samples

```bash
curl https://api.fire.com/business/v2/batches/4ADFB67A-0F5B-4A9A-9D74-34437250045C/internationaltransfers \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v2/batches/{batchUuid}/internationaltransfers`

Returns a paginated list of items in the specified batch. You will need to enable PERM_BUSINESS_GET_BATCH_INTERNATIONALTRANSFERS to use this endpoint.

<h3 id="list-items-for-an-international-transfer-batch-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|batchUuid|path|string|true|none|
|offset|query|integer(int64)|false|none|
|limit|query|integer(int64)|false|none|

> Example responses

> 200 Response

```json
{
  "total": 1,
  "items": [
    {
      "batchItemUuid": "F2AF3F2B-4406-4199-B249-B354F2CC6019",
      "status": "SUCCEEDED",
      "result": {
        "code": 500001,
        "message": "SUCCESS"
      },
      "dateCreated": "2021-04-04T10:48:53.540Z",
      "lastUpdated": "2021-04-04T10:48:53.540Z",
      "feeAmount": 0,
      "taxAmount": 0,
      "amountAfterCharges": 10000,
      "icanFrom": 2150,
      "payeeId": 1234,
      "amount": 10000,
      "paymentReason": "Other",
      "myRef": "Testing a transfer via batch",
      "yourRef": "Testing payee ref"
    }
  ]
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="list-items-for-an-international-transfer-batch-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A fire.com list object of Batch Items (Internal transfers, Bank transfers or International transfers).|Inline|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="list-items-for-an-international-transfer-batch-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|total|integer(int64)|false|none|total number of batches returned|
|items|[[BatchItemInternationalTransfer](#schemabatchiteminternationaltransfer)]|false|none|none|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Add an international transfer to a Batch

<a id="opIdaddInternationalTransferBatchPayment"></a>

> Code samples

```bash
curl https://api.fire.com/business/v2/batches/4ADFB67A-0F5B-4A9A-9D74-34437250045C/internationaltransfers \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "icanFrom": 2001,
    "payeeId": 15002,
    "amount": 500,
    "myRef": "Payment to John Smith for Consultancy in device.",
    "yourRef": "ACME LTD - INV 23434",
    "paymentReason": "Invoice Payment, Salary/Dividend Payment"
  }'
```

`POST /v2/batches/{batchUuid}/internationaltransfers`

This endpoint allows you to add an international transfer to a batch. International transfers must be added to a batch using the Payee ID (**Mode 1**). Payees must be set up using the web application.

**Mode 1:** Use the payee IDs of existing approved payees set up against your account. These batches can be approved in the normal manner.


> Body parameter

```json
{
  "icanFrom": 2001,
  "payeeId": 15002,
  "amount": 500,
  "myRef": "Payment to John Smith for Consultancy in device.",
  "yourRef": "ACME LTD - INV 23434",
  "paymentReason": "Invoice Payment, Salary/Dividend Payment"
}
```

<h3 id="add-an-international-transfer-to-a-batch-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|batchUuid|path|string|true|none|
|body|body|object|true|Details of **Mode 1**|
|» icanFrom|body|integer(int64)|false|The Fire account ID for the fire.com account the funds are taken from.|
|» payeeId|body|integer(int64)|false|The ID of the existing payee|
|» amount|body|integer(int64)|false|The value of the payment in the beneficiary currency. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).|
|» myRef|body|string|false|The reference on the transaction for your records - not shown to the beneficiary.|
|» yourRef|body|string|false|The reference on the transaction - displayed on the beneficiary bank statement.|
|» paymentReason|body|string|false|The reason for the payment, used for transaction monitoring purposes. Must be one of Invoice Payment\|Salary/Dividend Payment\|Expenses\|Savings\|Other|

> Example responses

> 200 Response

```json
{
  "batchItemUuid": "fba4a76a-ce51-4fc1-b562-98ec01299e4d"
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="add-an-international-transfer-to-a-batch-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Batch payment added successfully. **Note*** Please use batchUuid when submitting a batch, not batchItemUuid.|[NewBatchItemResponse](#schemanewbatchitemresponse)|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="add-an-international-transfer-to-a-batch-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Remove an internal transfer from a batch

<a id="opIddeleteInternalTransferBatchPayment"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/batches/4ADFB67A-0F5B-4A9A-9D74-34437250045C/internaltransfers/4ADFB67A-0F5B-4A9A-9D74-34437250045C \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /v1/batches/{batchUuid}/internaltransfers/{itemUuid}`

This endpoint will remove a Payment from the Batch (Internal Transfer). You can only remove payments before the batch is submitted for approval (while it is in the OPEN state). You will need to enable PERM_BUSINESS_DELETE_BATCH_INTERNALTRANSFERS to use this endpoint.

<h3 id="remove-an-internal-transfer-from-a-batch-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|batchUuid|path|string|true|none|
|itemUuid|path|string|true|none|

> Example responses

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="remove-an-internal-transfer-from-a-batch-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Batch payment deleted successfully.|None|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="remove-an-internal-transfer-from-a-batch-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Remove a bank transfer from a batch

<a id="opIddeleteBankTransferBatchPayment"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/batches/4ADFB67A-0F5B-4A9A-9D74-34437250045C/banktransfers/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /v1/batches/{batchUuid}/banktransfers/{itemUuid}`

This endpoint will remove a payment from the Batch (Bank Transfers). You can only remove payments before the batch is submitted for approval (while it is in the OPEN state). You will need to enable PERM_BUSINESS_DELETE_BATCH_BANKTRANSFERS to use this endpoint.

<h3 id="remove-a-bank-transfer-from-a-batch-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|batchUuid|path|string|true|none|
|itemUuid|path|string|true|none|

> Example responses

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="remove-a-bank-transfer-from-a-batch-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Batch payment deleted successfully.|None|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="remove-a-bank-transfer-from-a-batch-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Remove an international transfer from a batch

<a id="opIddeleteInternationalTransferBatchPayment"></a>

> Code samples

```bash
curl https://api.fire.com/business/v2/batches/4ADFB67A-0F5B-4A9A-9D74-34437250045C/internationaltransfers/string \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /v2/batches/{batchUuid}/internationaltransfers/{itemUuid}`

This endpoint will remove a payment from an existing Batch (International Transfers). You can only remove payments before the batch is submitted for approval (while it is in the OPEN state). You will need to enable PERM_BUSINESS_DELETE_BATCH_INTERNATIONALTRANSFERS to use this endpoint.

<h3 id="remove-an-international-transfer-from-a-batch-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|batchUuid|path|string|true|none|
|itemUuid|path|string|true|none|

> Example responses

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="remove-an-international-transfer-from-a-batch-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Batch payment deleted successfully.|None|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="remove-an-international-transfer-from-a-batch-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Get the details of a batch

<a id="opIdgetDetailsSingleBatch"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/batches/4ADFB67A-0F5B-4A9A-9D74-34437250045C \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v1/batches/{batchUuid}`

This endpoint will return the details of the batch specified in the API endpoint - {batchUuid}. You will need to enable PERM_BUSINESS_GET_BATCH to use this endpoint.

<h3 id="get-the-details-of-a-batch-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|batchUuid|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "batchUuid": "F2AF3F2B-4406-4199-B249-B354F2CC6019",
  "type": "INTERNAL_TRANSFER",
  "status": "COMPLETE",
  "sourceName": "Payment API",
  "batchName": "January 2018 Payroll",
  "jobNumber": "2018-01-PR",
  "callbackUrl": "https://my.webserver.com/cb/payroll",
  "currency": "EUR, GBP, USD",
  "numberOfItemsSubmitted": 1,
  "valueOfItemsSubmitted": 10000,
  "numberOfItemsFailed": 0,
  "valueOfItemsFailed": 0,
  "numberOfItemsSucceeded": 1,
  "valueOfItemsSucceeded": 10000,
  "lastUpdated": "2021-04-04T10:48:53.540Z",
  "dateCreated": "2021-04-04T10:48:53.540Z",
  "payeeChecks": {
    "countFullMatch": 1,
    "countPartialMatch": 1,
    "countNoMatch": 1,
    "countUnableToMatch": 1,
    "countPending": 1
  }
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="get-the-details-of-a-batch-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Returns the details of the batch specified in the API endpoint - {batchUuid}.|[Batch](#schemabatch)|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="get-the-details-of-a-batch-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Submit a batch

<a id="opIdsubmitBatch"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/batches/4ADFB67A-0F5B-4A9A-9D74-34437250045C \
  -X PUT \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`PUT /v1/batches/{batchUuid}`

This endpoint allows you to submit a batch (for approval in the case of a **BANK_TRANSFER** or **INTERNATIONAL_TRANSFER**). If this is an **INTERNAL_TRANSFER** batch, the transfers are immediately queued for processing. If this is a **BANK_TRANSFER** or **INTERNATIONAL_TRANSFER** batch, this will trigger requests for approval to the firework mobile apps of authorised users. Once those users approve the batch, it is queued for processing.

You can only submit a batch while it is in the OPEN state. You will need to enable PERM_BUSINESS_PUT_BATCH to use this endpoint.


<h3 id="submit-a-batch-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|batchUuid|path|string|true|none|

> Example responses

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="submit-a-batch-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|No body is returned - a HTTP 204 No Content response signifies the call was successful.|None|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="submit-a-batch-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Cancel a batch

<a id="opIdcancelBatchPayment"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/batches/4ADFB67A-0F5B-4A9A-9D74-34437250045C \
  -X DELETE \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`DELETE /v1/batches/{batchUuid}`

This endpoint will cancel a batch from being processed. You can only cancel a batch before it is submitted for approval (while it is in the OPEN state). You will need to enable PERM_BUSINESS_DELETE_BATCH to use this endpoint.

<h3 id="cancel-a-batch-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|batchUuid|path|string|true|none|

> Example responses

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="cancel-a-batch-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Batch payment deleted successfully.|None|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="cancel-a-batch-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## List approvals for a batch

<a id="opIdgetListofApproversForBatch"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/batches/4ADFB67A-0F5B-4A9A-9D74-34437250045C/approvals \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v1/batches/{batchUuid}/approvals`

This endpoint will return a list of the approvers for the selected batch. You will need to enable PERM_BUSINESS_GET_BATCH_APPROVALS to use this endpoint.

<h3 id="list-approvals-for-a-batch-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|batchUuid|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "approvals": [
    {
      "userId": 3138,
      "emailAddress": "jane.doe@example.com",
      "firstName": "Jane",
      "lastName": "Doe",
      "mobileNumber": 353871234567,
      "status": "PENDING_APPROVAL",
      "lastUpdated": "2021-04-04T10:48:53.540Z"
    }
  ]
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="list-approvals-for-a-batch-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A list of approvers for this batch.|[BatchApprover](#schemabatchapprover)|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="list-approvals-for-a-batch-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

<h1 id="fire-financial-services-business-api-open-banking">Open Banking</h1>

Fire Open Payments is a feature of the fire.com business account that leverages Open Banking to allow your customers to pay you via bank transfer and to reconcile those payments as they are received into your fire.com GBP or EUR account.

## Create a payment request

<a id="opIdnewPaymentRequest"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/paymentrequests \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "currency": "EUR",
    "type": "OTHER",
    "icanTo": 42,
    "amount": 1000,
    "myRef": "Fees",
    "description": "Gym Fees Oct 2020",
    "maxNumberPayments": 1,
    "expiry": "2020-10-22T07:48:56.460Z",
    "returnUrl": "https://example.com/callback",
    "orderDetails": {
      "merchantNumber": "1234567",
      "orderId": "6c28a47d-4502-4111",
      "productId": "ZFDAA-1221",
      "customerNumber": "123645",
      "variableReference": "John Doe",
      "comment1": "Additional comments about the transaction",
      "comment2": "Additional comments about the transaction",
      "merchantCustomerIdentification": "CustNum-303863544",
      "deliveryAddressLine1": "12 The Street",
      "deliveryAddressLine2": "The Way",
      "deliveryCity": "London",
      "deliveryPostCode": "EC15155",
      "deliveryCountry": "GB"
    },
    "collectFields": "ADDRESS|REFERENCE|COMMENT1",
    "mandatoryFields": "ADDRESS|REFERENCE|COMMENT1",
    "additionalFields": "ORDER_ID|PRODUCT_ID|CUSTOMER_ID|CUSTOMER_NUMBER|COMMENT2"
  }'
```

`POST /v1/paymentrequests`

This endpoint creates a new Open Banking Payment request. A code is returned that can be shared to your customers as a URL by any channel you wish. See our [Guide to Fire Open Payments](/docs/fire-open-payments) for more details. You will need to enable PERM_BUSINESS_POST_PAYMENT_REQUEST to use this endpoint. 


> Body parameter

```json
{
  "currency": "EUR",
  "type": "OTHER",
  "icanTo": 42,
  "amount": 1000,
  "myRef": "Fees",
  "description": "Gym Fees Oct 2020",
  "maxNumberPayments": 1,
  "expiry": "2020-10-22T07:48:56.460Z",
  "returnUrl": "https://example.com/callback",
  "orderDetails": {
    "merchantNumber": "1234567",
    "orderId": "6c28a47d-4502-4111",
    "productId": "ZFDAA-1221",
    "customerNumber": "123645",
    "variableReference": "John Doe",
    "comment1": "Additional comments about the transaction",
    "comment2": "Additional comments about the transaction",
    "merchantCustomerIdentification": "CustNum-303863544",
    "deliveryAddressLine1": "12 The Street",
    "deliveryAddressLine2": "The Way",
    "deliveryCity": "London",
    "deliveryPostCode": "EC15155",
    "deliveryCountry": "GB"
  },
  "collectFields": "ADDRESS|REFERENCE|COMMENT1",
  "mandatoryFields": "ADDRESS|REFERENCE|COMMENT1",
  "additionalFields": "ORDER_ID|PRODUCT_ID|CUSTOMER_ID|CUSTOMER_NUMBER|COMMENT2"
}
```

<h3 id="create-a-payment-request-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[NewPaymentRequest](#schemanewpaymentrequest)|true|Details of the new payment request|
|» currency|body|string|true|Either `EUR` or `GBP`, and must correspond to the currency of the account the funds are being lodged into in the `icanTo`.|
|» type|body|string|true|The type of Fire Open Payment that was created|
|» icanTo|body|integer(int64)|true|The ican of the account to collect the funds into. Must be one of your fire.com Accounts.|
|» amount|body|integer(int64)|false|The requested amount to pay. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).|
|» myRef|body|string|true|An internal description of the request.|
|» description|body|string|true|A public facing description of the request. This will be shown to the user when they tap or scan the request. Fire will truncate to 18 characters to ensure it is accepted by all banks. It is safest to use only numbers, letters, spaces and a fullstop (.) Special characters are not accepted by most banks and errors will only occur after the customer has approved the payment.|
|» maxNumberPayments|body|integer|false|The max number of people who can pay this request. Must be set to 1 for the ECOMMERCE_GOODS and ECOMMERCE_SERVICES types.|
|» expiry|body|string(date-time)|false|This is the expiry of the payment request. After this time, the payment cannot be paid.|
|» returnUrl|body|string|false|The merchant return URL where the customer will be re-directed to with the result of the transaction. The returnUrl variable should handle two scenarios. If the user cancels the payment before reaching their banking app, URLs are identified with a /return?status=cancelled. If the user proceeds to their banking app, URLs are identified with /paymentUUID={paymentUUID}|
|» orderDetails|body|[OrderDetails](#schemaorderdetails)|false|none|
|» collectFields|body|string|false|For the hosted option, the payer will be asked to fill in these fields but they will not be mandatory. You can choose to collect any of the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.|
|» mandatoryFields|body|string|false|For the hosted option, these fields will be mandatory for the payer to fill in on the hosted payment page. You can choose to collect any the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.|
|» additionalFields|body|string|false|These fields will be displayed to the payer when using the hosted option. You can choose to display any of `ORDER_ID`, `PRODUCT_ID`, `CUSTOMER_ID`, `CUSTOMER_NUMBER` and `COMMENT2` to the payer.|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» currency|EUR|
|» currency|GBP|
|» type|OTHER|

> Example responses

> 201 Response

```json
{
  "code": "1234abcd",
  "type": "OTHER"
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="create-a-payment-request-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|Payment Request created successfully|[PaymentRequestResponse](#schemapaymentrequestresponse)|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="create-a-payment-request-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Get payment request details

<a id="opIdgetPaymentRequestDetails"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/paymentrequests/1234abcd \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v1/paymentrequests/{paymentRequestCode}`

This endpoint will retrieve the details of an Open Banking Payment request. You will need to enable PERM_BUSINESS_GET_PAYMENT_REQUEST to use this endpoint.


<h3 id="get-payment-request-details-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|paymentRequestCode|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "code": "1234abcd",
  "type": "OTHER",
  "direction": "SENT",
  "status": "ACTIVE",
  "currency": "GBP",
  "accountName": "Sterling Account",
  "amount": 1000,
  "description": "test",
  "myRef": "test",
  "dateCreated": "2019-08-22T07:48:56.460Z",
  "icanTo": 1234,
  "orderDetails": {
    "merchantNumber": "1234567",
    "orderId": "6c28a47d-4502-4111",
    "productId": "ZFDAA-1221",
    "customerNumber": "123645",
    "variableReference": "John Doe",
    "comment1": "Additional comments about the transaction",
    "comment2": "Additional comments about the transaction",
    "merchantCustomerIdentification": "CustNum-303863544",
    "deliveryAddressLine1": "12 The Street",
    "deliveryAddressLine2": "The Way",
    "deliveryCity": "London",
    "deliveryPostCode": "EC15155",
    "deliveryCountry": "GB"
  },
  "countTimesViewedPaymentDetailsPage": 0,
  "countTimesViewedSelectBankPage": 0,
  "countTimesViewedConsentPage": 0,
  "countTimesViewedResponsePage": 0,
  "countTimesConsented": 0,
  "countTimesAuthorised": 0,
  "totalAmountAuthorised": 0,
  "countTimesPaid": 0,
  "totalAmountPaid": 0
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="get-payment-request-details-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The Payment Request details object|[PaymentRequest](#schemapaymentrequest)|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="get-payment-request-details-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Get list of all payment attempts related to a payment request

<a id="opIdgetPaymentRequestPaymentsv2"></a>

> Code samples

```bash
curl https://api.fire.com/business/v2/paymentrequests/1234abcd/payments \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v2/paymentrequests/{paymentRequestCode}/payments`

This endpoint will retrieve the list of payments attempted against an Open Banking Payment request. You will need to enable PERM_BUSINESS_GET_PAYMENT_REQUEST_PAYMENTS to use this endpoint.


<h3 id="get-list-of-all-payment-attempts-related-to-a-payment-request-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|paymentRequestCode|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "type": "OTHER",
  "paymentRequestCode": "1234abcd",
  "transactionType": "REFUND_REQUEST",
  "endToEndId": "FIRE1234567890",
  "paymentUuid": "4ADFB67A-0F5B-4A9A-9D74-34437250045C",
  "relatedPaymentUuid": "4ADFB67A-0F5B-4A9A-9D74-34437250045C",
  "status": "AWAITING_AUTHORISATION",
  "reason": "Gym Closed for repairs.",
  "amountBeforeCharges": 1000,
  "feeAmount": 1000,
  "amountAfterCharges": 1000,
  "currency": {
    "code": "EUR",
    "description": "Euro"
  },
  "myRef": "Fees",
  "description": "Gym Fees Oct 2020",
  "returnUrl": "https://example.com/callback",
  "webhookUrl": "https://example.com/webhook",
  "relatedAccountTxnId": 41234,
  "relatedPayeeId": 41234,
  "dateFundsReceived": "2020-10-22T07:48:56.460Z",
  "dateCreated": "2020-10-22T07:48:56.460Z",
  "lastUpdated": "2019-08-22T07:48:56.460Z",
  "orderDetails": {
    "merchantNumber": "1234567",
    "orderId": "6c28a47d-4502-4111",
    "productId": "ZFDAA-1221",
    "customerNumber": "123645",
    "variableReference": "John Doe",
    "comment1": "Additional comments about the transaction",
    "comment2": "Additional comments about the transaction",
    "merchantCustomerIdentification": "CustNum-303863544",
    "deliveryAddressLine1": "12 The Street",
    "deliveryAddressLine2": "The Way",
    "deliveryCity": "London",
    "deliveryPostCode": "EC15155",
    "deliveryCountry": "GB"
  },
  "to": {
    "type": "FIRE_ACCOUNT",
    "account": {
      "type": "FIRE_ACCOUNT",
      "account": {
        "id": 42,
        "alias": "Main Account",
        "bic": "CPAYIE2D",
        "iban": "IE54CPAY99119911111111",
        "nsc": "232221",
        "accountNumber": "11111111"
      }
    }
  },
  "bank": {
    "aspspUuid": "4ADFB67A-0F5B-4A9A-9D74-34437250045C",
    "alias": "Demo Bank",
    "logoUrl": "https://assets.fire.com/pisp/demo.svg",
    "country": {
      "code": "GB",
      "description": "United Kingdom"
    },
    "currency": {
      "code": "EUR",
      "description": "Euro"
    },
    "dateCreated": "2019-08-22T07:48:56.460Z",
    "lastUpdated": "2019-08-22T07:48:56.460Z"
  },
  "domesticPaymentId": "sdp-1-66ebd30c-c0e1-4a54-9865-f2a7bfedabcf",
  "allowFopReceipt": true
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="get-list-of-all-payment-attempts-related-to-a-payment-request-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The Payment Request Payments|[PaymentRequestPayment](#schemapaymentrequestpayment)|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="get-list-of-all-payment-attempts-related-to-a-payment-request-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Get a report from a payment request

<a id="opIdgetPaymentRequestReportV2"></a>

> Code samples

```bash
curl https://api.fire.com/business/v2/paymentrequests/1234abcd/reports \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v2/paymentrequests/{paymentRequestCode}/reports`

This endpoint will retrieve a report for an Open Banking Payment request. You will need to enable PERM_BUSINESS_GET_PAYMENT_REQUEST_REPORTS to use this endpoint.


<h3 id="get-a-report-from-a-payment-request-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|paymentRequestCode|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "currency": "EUR",
  "amount": 0,
  "numberOfTimes": 0
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="get-a-report-from-a-payment-request-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The Payment Request Report|[PaymentRequestReport](#schemapaymentrequestreport)|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="get-a-report-from-a-payment-request-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Get a list of payment request transactions

<a id="opIdgetPaymentRequestsSentV2"></a>

> Code samples

```bash
curl https://api.fire.com/business/v2/paymentrequests/sent \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v2/paymentrequests/sent`

This endpoint will retrieve the list of open banking payment requests made on your account. You will need to enable PERM_BUSINESS_GET_PAYMENT_REQUEST_TRANSACTIONS to use this endpoint.


> Example responses

> 200 Response

```json
{
  "total": 3,
  "dateRangeTo": 1726571260003,
  "paymentRequests": [
    {
      "accountName": "Euro Account",
      "amount": 0,
      "code": "1234abcd",
      "currency": "EUR",
      "dateCreated": "2024-09-12T14:55:03.857Z",
      "description": "FIRE/John Doe",
      "direction": "SENT",
      "icanTo": 66204,
      "maxNumberPayments": 1,
      "myRef": "Terminal",
      "orderDetails": {
        "merchantNumber": "1234567",
        "orderId": "6c28a47d-4502-4111",
        "productId": "ZFDAA-1221",
        "customerNumber": "123645",
        "variableReference": "John Doe",
        "comment1": "Additional comments about the transaction",
        "comment2": "Additional comments about the transaction",
        "merchantCustomerIdentification": "CustNum-303863544",
        "deliveryAddressLine1": "12 The Street",
        "deliveryAddressLine2": "The Way",
        "deliveryCity": "London",
        "deliveryPostCode": "EC15155",
        "deliveryCountry": "GB"
      },
      "status": "AWAITING_AUTHORISATION",
      "type": "OTHER"
    }
  ]
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="get-a-list-of-payment-request-transactions-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The list of payment requests sent|[PaymentRequestsSent](#schemapaymentrequestssent)|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="get-a-list-of-payment-request-transactions-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## List details of a public payment request

<a id="opIdgetPublicPaymentRequest"></a>

> Code samples

```bash
curl https://api.fire.com/business/v2/paymentrequests/1234abcd/public \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v2/paymentrequests/{paymentRequestCode}/public`

This endpoint returns an object of payment request information. You will need to enable PERM_BUSINESS_GET_PUBLIC_PAYMENT_REQUEST to use this endpoint.

<h3 id="list-details-of-a-public-payment-request-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|paymentRequestCode|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "code": "abcdefgh",
  "pisp": "FIRE",
  "status": "ACTIVE",
  "currency": {
    "code": "EUR",
    "description": "Euro"
  },
  "amount": 0,
  "description": "test",
  "dateCreated": "2024-09-12T14:55:03.857Z",
  "mandatoryFields": "REFERNCE",
  "sender": {
    "type": "BUSINESS",
    "name": "johndoe",
    "businessAddress": {
      "type": "BUSINESS",
      "address1": "1, 1 street, Dublin",
      "city": "Dublin 1",
      "country": {
        "code": "GB",
        "description": "United Kingdom"
      }
    }
  }
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="list-details-of-a-public-payment-request-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The Payment Request Information|[PublicPaymentRequest](#schemapublicpaymentrequest)|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="list-details-of-a-public-payment-request-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Get payment details

<a id="opIdgetPaymentDetailsv2"></a>

> Code samples

```bash
curl https://api.fire.com/business/v2/payments/4ADFB67A-0F5B-4A9A-9D74-34437250045C \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v2/payments/{paymentUuid}`

This endpoint will return the details of a specific open banking payment. You will need to enable PERM_BUSINESS_GET_PAYMENT to use this endpoint.

As your customer goes through the payment submission journey, the payment status will change. The endpoint will return one of the following statuses:

* `AWAITING_AUTHORISATION` - This is the initial status of all payments, indicating that the user has consented to be directed to their ASPSP/Bank's application. Payments remaining at this status may be considered abandoned.
* `AWAITING_MULTI_AUTHORISATION` - Some business accounts require dual authorisation for payments.
* `NOT_AUTHORISED` - This is a final status, and indicates that the payment initiation was cancelled by the customer, rejected by the ASPSP/Bank, an error response returned by the ASPSP/Bank, eg. low balance in the customers account.
* `PENDING` - The customer has authorised the payment in their app, but their ASPSP/bank may want to carry out an internal check before funding the transaction.
* `AUTHORISED` - The payment is successfully initiated, having been authorised by your customer and their ASPSP/Bank.

Once the payment is successfully initiated, ie. `AUTHORISED`, the ASPSP/Bank should settle the funds, which are then applied to your Fire account.

* `FUNDS_CONFIRMED` - This status is currently available for GBP payments only. The payment has been received by Fire and will be applied to your account in the next file run.
* `SETTLED` - This is a final status, indicating that funds have been applied to your Fire GBP or EUR account.


<h3 id="get-payment-details-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|paymentUuid|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "type": "OTHER",
  "paymentRequestCode": "1234abcd",
  "transactionType": "REFUND_REQUEST",
  "endToEndId": "FIRE1234567890",
  "paymentUuid": "4ADFB67A-0F5B-4A9A-9D74-34437250045C",
  "relatedPaymentUuid": "4ADFB67A-0F5B-4A9A-9D74-34437250045C",
  "status": "AWAITING_AUTHORISATION",
  "reason": "Gym Closed for repairs.",
  "amountBeforeCharges": 1000,
  "feeAmount": 1000,
  "amountAfterCharges": 1000,
  "currency": {
    "code": "EUR",
    "description": "Euro"
  },
  "myRef": "Fees",
  "description": "Gym Fees Oct 2020",
  "returnUrl": "https://example.com/callback",
  "webhookUrl": "https://example.com/webhook",
  "relatedAccountTxnId": 41234,
  "relatedPayeeId": 41234,
  "dateFundsReceived": "2020-10-22T07:48:56.460Z",
  "dateCreated": "2020-10-22T07:48:56.460Z",
  "lastUpdated": "2019-08-22T07:48:56.460Z",
  "orderDetails": {
    "merchantNumber": "1234567",
    "orderId": "6c28a47d-4502-4111",
    "productId": "ZFDAA-1221",
    "customerNumber": "123645",
    "variableReference": "John Doe",
    "comment1": "Additional comments about the transaction",
    "comment2": "Additional comments about the transaction",
    "merchantCustomerIdentification": "CustNum-303863544",
    "deliveryAddressLine1": "12 The Street",
    "deliveryAddressLine2": "The Way",
    "deliveryCity": "London",
    "deliveryPostCode": "EC15155",
    "deliveryCountry": "GB"
  },
  "to": {
    "type": "FIRE_ACCOUNT",
    "account": {
      "type": "FIRE_ACCOUNT",
      "account": {
        "id": 42,
        "alias": "Main Account",
        "bic": "CPAYIE2D",
        "iban": "IE54CPAY99119911111111",
        "nsc": "232221",
        "accountNumber": "11111111"
      }
    }
  },
  "bank": {
    "aspspUuid": "4ADFB67A-0F5B-4A9A-9D74-34437250045C",
    "alias": "Demo Bank",
    "logoUrl": "https://assets.fire.com/pisp/demo.svg",
    "country": {
      "code": "GB",
      "description": "United Kingdom"
    },
    "currency": {
      "code": "EUR",
      "description": "Euro"
    },
    "dateCreated": "2019-08-22T07:48:56.460Z",
    "lastUpdated": "2019-08-22T07:48:56.460Z"
  },
  "domesticPaymentId": "sdp-1-66ebd30c-c0e1-4a54-9865-f2a7bfedabcf",
  "allowFopReceipt": true
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="get-payment-details-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|The Payment Request details object|[PaymentRequestPayment](#schemapaymentrequestpayment)|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="get-payment-details-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Get list of ASPSPs / Banks

<a id="opIdgetListOfAspsps"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/aspsps \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v1/aspsps`

This endpoint will return all ASPSPs (Account Servicing Payment Service Provider) / banks available to you for open banking payments. The list can be filtered by currency. You will need to enable PERM_BUSINESS_GET_ASPSPS to use this endpoint.
***This endpoint is only required if you intend to host the “Select ASPSP / bank” page yourself.***


<h3 id="get-list-of-aspsps-banks-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|currency|query|string|false|The three letter code for the currency - either `EUR` or `GBP`. Use this to filter the list for banks that can be used to pay in a certain currency.|

> Example responses

> 200 Response

```json
{
  "total": 10,
  "aspsps": [
    {
      "aspspUuid": "4ADFB67A-0F5B-4A9A-9D74-34437250045C",
      "alias": "Demo Bank",
      "logoUrl": "https://assets.fire.com/pisp/demo.svg",
      "country": {
        "code": "GB",
        "description": "United Kingdom"
      },
      "currency": {
        "code": "EUR",
        "description": "Euro"
      },
      "dateCreated": "2019-08-22T07:48:56.460Z",
      "lastUpdated": "2019-08-22T07:48:56.460Z"
    }
  ]
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="get-list-of-aspsps-banks-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A list of ASPSPs the customers can use to pay a payment.<br>|Inline|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="get-list-of-aspsps-banks-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|total|integer|false|none|The total number of ASPSPs in the list.|
|aspsps|[[Aspsp](#schemaaspsp)]|false|none|none|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Update the status of a payment request

<a id="opIdupdatePaymentRequest"></a>

> Code samples

```bash
curl https://api.fire.com/business/v2/paymentrequests/xyzabcde/status \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "status": "ACTIVE"
  }'
```

`PUT /v2/paymentrequests/{paymentRequestCode}/status`

This endpoint will update the status of a payment request. The payment request should be active or removed. You will need to enable PERM_BUSINESS_PUT_PAYMENT_REQUEST_STATUS to use this endpoint.


> Body parameter

```json
{
  "status": "ACTIVE"
}
```

<h3 id="update-the-status-of-a-payment-request-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|paymentRequestCode|path|string|true|none|
|body|body|[Status](#schemastatus)|true|The status the payment request should be changed to|
|» status|body|string|false|The status to update the payment request to|

> Example responses

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="update-the-status-of-a-payment-request-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|204 no content|None|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="update-the-status-of-a-payment-request-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

<h1 id="fire-financial-services-business-api-debit-cards">Debit Cards</h1>

View and manage the cards linked to your accounts.

## List debit cards

<a id="opIdgetListofCards"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/cards \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v1/cards`

This endpoint returns a list of cards related to your Fire account. You will need to enable PERM_BUSINESS_GET_CARDS to use this endpoint.

> Example responses

> 200 Response

```json
{
  "cards": [
    {
      "blocked": false,
      "cardId": 51,
      "dateCreated": "2017-01-19T16:38:15.803Z",
      "emailAddress": "user@example.com",
      "expiryDate": "2019-01-31T00:00:00.000Z",
      "firstName": "John",
      "lastName": "Doe",
      "eurIcan": 2150,
      "gbpIcan": 2152,
      "maskedPan": "537455******1111",
      "provider": "MASTERCARD",
      "status": "LIVE",
      "statusReason": "LOST_CARD",
      "userId": 3138
    }
  ]
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="list-debit-cards-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Successful response|Inline|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="list-debit-cards-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|cards|[[Card](#schemacard)]|false|none|none|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Create a new Fire debit card

<a id="opIdcreateNewCard"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/cards \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "userId": 3245,
    "cardPin": 5345,
    "eurIcan": 2150,
    "gbpIcan": 2152,
    "addressType": "BUSINESS",
    "acceptFeesAndCharges": true
  }'
```

`POST /v1/cards`

This endpoint allows you to create a debit card to be linked to your Fire account. You can create multiple debit cards which can be linked to your Fire accounts. You will need to enable PERM_BUSINESS_POST_CARDS to use this endpoint.

> Body parameter

```json
{
  "userId": 3245,
  "cardPin": 5345,
  "eurIcan": 2150,
  "gbpIcan": 2152,
  "addressType": "BUSINESS",
  "acceptFeesAndCharges": true
}
```

<h3 id="create-a-new-fire-debit-card-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[NewCard](#schemanewcard)|true|Details of the new card|
|» userId|body|integer(int64)|false|none|
|» cardPin|body|string|false|none|
|» eurIcan|body|integer(int64)|false|none|
|» gbpIcan|body|integer(int64)|false|none|
|» addressType|body|string|false|none|
|» acceptFeesAndCharges|body|boolean|false|none|

#### Enumerated Values

|Parameter|Value|
|---|---|
|» addressType|HOME|
|» addressType|BUSINESS|

> Example responses

> 200 Response

```json
{
  "cardId": 51,
  "maskedPan": "537455******1111",
  "expiryDate": "2019-01-31T00:00:00.000Z",
  "status": "CREATED_ACTIVE"
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="create-a-new-fire-debit-card-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Card created successfully|[NewCardResponse](#schemanewcardresponse)|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="create-a-new-fire-debit-card-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Get a list of debit card transactions

<a id="opIdgetListofCardTransactions"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/me/cards/0/transactions \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v1/me/cards/{cardId}/transactions`

This endpoint returns a list of cards transactions related to your Fire card. You will need to enable PERM_BUSINESS_GET_MY_CARD_TRANSACTIONS to use this endpoint.

<h3 id="get-a-list-of-debit-card-transactions-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|cardId|path|integer(int64)|true|none|
|limit|query|integer(int64)|false|none|
|offset|query|integer(int64)|false|none|

> Example responses

> 200 Response

```json
[
  {
    "total": 1,
    "dateRangeTo": 1547744156603,
    "transactions": [
      {
        "txnId": 30157,
        "refId": 26774,
        "ican": 1951,
        "currency": {
          "code": "EUR",
          "description": "Euro"
        },
        "amountBeforeCharges": 5000,
        "feeAmount": 0,
        "taxAmount": 0,
        "amountAfterCharges": 5000,
        "balance": 8500,
        "myRef": "Transfer to main account",
        "yourRef": "From John Smith",
        "date": "2021-04-13T11:06:32.437Z",
        "paymentRequestPublicCode": "1abcdefg",
        "card": {
          "cardId": 0,
          "provider": "string",
          "alias": "string",
          "maskedPan": "string",
          "embossCardName": "string",
          "embossBusinessName": "string",
          "expiryDate": "1970-01-01T00:00:00Z"
        },
        "type": "WITHDRAWAL",
        "dateAcknowledged": "2021-04-13T11:06:32.437Z",
        "fxTradeDetails": {
          "buyCurrency": "GBP",
          "sellCurrency": "EUR",
          "fixedSide": "SELL",
          "buyAmount": 359,
          "sellAmount": 500,
          "rate4d": 7180,
          "provider": "TCC"
        },
        "batchItemDetails": {
          "batchPublicUuid": "F2AF3F2B-4406-4199-B249-B354F2CC6019",
          "batchItemPublicUuid": "F2AF3F2B-4406-4199-B249-B354F2CC6019",
          "batchName": "Payroll 2022-11",
          "jobNumber": "2018-01-PR"
        },
        "directDebitDetails": {
          "directDebitUuid": "42de0705-e3f1-44fa-8c41-79973eb80eb2",
          "mandateUUid": "f171b143-e3eb-47de-85a6-1c1f1108c701",
          "originatorReference": "VODA-123456",
          "originatorName": "Vodafone PLC",
          "originatorAlias": "Three",
          "directDebitReference": "VODA-ABC453-1",
          "originatorLogoUrlSmall": "https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png",
          "originatorLogoUrlLarge": "https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png",
          "mandateReference": "CRZ-102190123",
          "mandateUuid": "28d627c3-1889-44c8-ae59-6f6b20239260"
        },
        "proprietarySchemeDetails": [
          {
            "type": "SCT",
            "data": "remittanceInfoUnstructured^FIRE440286865OD1|instructionId^O223151336499079"
          }
        ],
        "relatedParty": {
          "type": "FIRE_ACCOUNT",
          "account": {
            "id": 42,
            "alias": "Main Account",
            "bic": "CPAYIE2D",
            "iban": "IE54CPAY99119911111111",
            "nsc": "232221",
            "accountNumber": "11111111"
          }
        },
        "eventUuid": "42de0705-e3f1-44fa-8c41-79973eb80eb2"
      }
    ]
  }
]
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="get-a-list-of-debit-card-transactions-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Successful response|Inline|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="get-a-list-of-debit-card-transactions-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[object]|false|none|none|
|» total|integer(int64)|false|none|The total number of card transactions in the list.|
|» dateRangeTo|integer(int64)|false|none|milisecond timestamp of date range to value.|
|» transactions|[[Transaction](#schematransaction)]|false|none|none|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Block a Fire debit card

<a id="opIdblockCard"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/me/cards/0/block \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /v1/me/cards/{cardId}/block`

This endpoint allows you to block a card on your Fire account. This updates the status of an existing card to block which prevents any transactions being carried out with that card. You will need to enable PERM_BUSINESS_POST_MY_CARD_BLOCK to use this endpoint.

<h3 id="block-a-fire-debit-card-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|cardId|path|integer(int64)|true|none|

> Example responses

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="block-a-fire-debit-card-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|No body is returned - “Status 204 No Content” signifies the call was successful.|None|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="block-a-fire-debit-card-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Unblock a Fire debit card

<a id="opIdunblockCard"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/me/cards/0/unblock \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /v1/me/cards/{cardId}/unblock`

This endpoint updates status of an existing card to unblock which means that transactions can be carried out with that card. You will need to enable PERM_BUSINESS_POST_MY_CARD_UNBLOCK to use this endpoint.

<h3 id="unblock-a-fire-debit-card-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|cardId|path|integer(int64)|true|none|

> Example responses

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="unblock-a-fire-debit-card-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|No body is returned - “Status 204 No Content” signifies the call was successful.|None|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="unblock-a-fire-debit-card-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

<h1 id="fire-financial-services-business-api-fx">FX</h1>

View your FX rates

## Get FX rates

<a id="opIdgetFXRates"></a>

> Code samples

```bash
curl 'https://api.fire.com/business/v2/fx/rate?sellCurrency=string&buyCurrency=string' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v2/fx/rate`

This endpoint returns the exchange rate between two currencies. You will need to enable PERM_BUSINESS_GET_FX_RATE to use this endpoint.

<h3 id="get-fx-rates-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|sellCurrency|query|string|true|none|
|buyCurrency|query|string|true|none|

> Example responses

> 200 Response

```json
{
  "provider": "TCC",
  "buyCurrency": "GBP",
  "sellCurrency": "EUR",
  "fixedSide": "SELL",
  "buyAmount": 0,
  "sellAmount": 0,
  "rate4d": 8381
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="get-fx-rates-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|An object of FX information|[FxRate](#schemafxrate)|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="get-fx-rates-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

<h1 id="fire-financial-services-business-api-payees">Payees</h1>

List the beneficiaries associated with the account.

## List payees

<a id="opIdgetPayees"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/payees \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v1/payees`

This endpoint will return all payees on your account. You will need to enable PERM_BUSINESS_GET_FUNDING_SOURCES to use this endpoint.


<h3 id="list-payees-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|limit|query|integer(int64)|false|none|
|offset|query|integer(int64)|false|none|

> Example responses

> 200 Response

```json
{
  "total": 1,
  "fundingSources": [
    {
      "id": 742,
      "currency": {
        "code": "EUR",
        "description": "Euro"
      },
      "status": "LIVE",
      "accountName": "Joe",
      "accountHolderName": "Joe Bloggs",
      "bic": "BOFIIE2DXXX",
      "iban": "IE86BOFI90535211111111",
      "nsc": "998822",
      "accountNumber": "12345678",
      "combinedAccountNumbers": "string",
      "createdBy": "CUSTOMER",
      "dateCreated": "2019-08-22T07:48:56.460Z",
      "sepaInstReachable": true
    }
  ]
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="list-payees-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|An array of Payees|Inline|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="list-payees-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|total|integer|false|none|The total number of payees in the list.|
|fundingSources|[[Payee](#schemapayee)]|false|none|none|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Get details of a payee

<a id="opIdgetPayeeDetails"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/payees/346748 \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v1/payees/{payeeId}`

This endpoint will retrieve the details of a specific payee. You will need to enable PERM_BUSINESS_GET_FUNDING_SOURCE to use this endpoint.


<h3 id="get-details-of-a-payee-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|payeeId|path|integer(int64)|true|none|

> Example responses

> 200 Response

```json
{
  "id": 742,
  "currency": {
    "code": "EUR",
    "description": "Euro"
  },
  "status": "LIVE",
  "accountName": "Joe",
  "accountHolderName": "Joe Bloggs",
  "bic": "BOFIIE2DXXX",
  "iban": "IE86BOFI90535211111111",
  "nsc": "998822",
  "accountNumber": "12345678",
  "combinedAccountNumbers": "string",
  "createdBy": "CUSTOMER",
  "dateCreated": "2019-08-22T07:48:56.460Z",
  "sepaInstReachable": true
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="get-details-of-a-payee-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|An array of payee information|[Payee](#schemapayee)|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="get-details-of-a-payee-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## List transaction for a payee account

<a id="opIdgetPayeeTransactions"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/payees/346748/transactions \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v1/payees/{payeeId}/transactions`

This endpoint retrieves the list of transactions and transaction information associated with a payee. You will need to enable PERM_BUSINESS_GET_FUNDING_SOURCE_TRANSACTIONS to use this endpoint.


<h3 id="list-transaction-for-a-payee-account-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|payeeId|path|integer(int64)|true|none|

> Example responses

> 200 Response

```json
{
  "total": 1,
  "dateRangeTo": 1547744156603,
  "transactions": [
    {
      "txnId": 30157,
      "refId": 26774,
      "ican": 1951,
      "currency": {
        "code": "EUR",
        "description": "Euro"
      },
      "amountBeforeCharges": 5000,
      "feeAmount": 0,
      "taxAmount": 0,
      "amountAfterCharges": 5000,
      "balance": 8500,
      "myRef": "Transfer to main account",
      "yourRef": "From John Smith",
      "date": "2021-04-13T11:06:32.437Z",
      "paymentRequestPublicCode": "1abcdefg",
      "card": {
        "cardId": 0,
        "provider": "string",
        "alias": "string",
        "maskedPan": "string",
        "embossCardName": "string",
        "embossBusinessName": "string",
        "expiryDate": "1970-01-01T00:00:00Z"
      },
      "type": "WITHDRAWAL",
      "dateAcknowledged": "2021-04-13T11:06:32.437Z",
      "fxTradeDetails": {
        "buyCurrency": "GBP",
        "sellCurrency": "EUR",
        "fixedSide": "SELL",
        "buyAmount": 359,
        "sellAmount": 500,
        "rate4d": 7180,
        "provider": "TCC"
      },
      "batchItemDetails": {
        "batchPublicUuid": "F2AF3F2B-4406-4199-B249-B354F2CC6019",
        "batchItemPublicUuid": "F2AF3F2B-4406-4199-B249-B354F2CC6019",
        "batchName": "Payroll 2022-11",
        "jobNumber": "2018-01-PR"
      },
      "directDebitDetails": {
        "directDebitUuid": "42de0705-e3f1-44fa-8c41-79973eb80eb2",
        "mandateUUid": "f171b143-e3eb-47de-85a6-1c1f1108c701",
        "originatorReference": "VODA-123456",
        "originatorName": "Vodafone PLC",
        "originatorAlias": "Three",
        "directDebitReference": "VODA-ABC453-1",
        "originatorLogoUrlSmall": "https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png",
        "originatorLogoUrlLarge": "https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png",
        "mandateReference": "CRZ-102190123",
        "mandateUuid": "28d627c3-1889-44c8-ae59-6f6b20239260"
      },
      "proprietarySchemeDetails": [
        {
          "type": "SCT",
          "data": "remittanceInfoUnstructured^FIRE440286865OD1|instructionId^O223151336499079"
        }
      ],
      "relatedParty": {
        "type": "FIRE_ACCOUNT",
        "account": {
          "id": 42,
          "alias": "Main Account",
          "bic": "CPAYIE2D",
          "iban": "IE54CPAY99119911111111",
          "nsc": "232221",
          "accountNumber": "11111111"
        }
      },
      "eventUuid": "42de0705-e3f1-44fa-8c41-79973eb80eb2"
    }
  ]
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="list-transaction-for-a-payee-account-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|An array of payee transaction information|Inline|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="list-transaction-for-a-payee-account-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|total|integer(int64)|false|none|The total number of card transactions in the list.|
|dateRangeTo|integer(int64)|false|none|milisecond timestamp of date range to value.|
|transactions|[[Transaction](#schematransaction)]|false|none|none|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

<h1 id="fire-financial-services-business-api-direct-debits">Direct Debits</h1>

The fire.com api allows businesses to automate direct debit payment actions on their fire.com business accounts.

## List all direct debits

<a id="opIdgetDirectDebitsForMandateUuid"></a>

> Code samples

```bash
curl 'https://api.fire.com/business/v1/directdebits?mandateUuid=1A07774B-1461-4595-BC4B-423B739712AF' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v1/directdebits`

This endpoint will retrieve all direct debit payments associated with a direct debit mandate. You will need to enable PERM_BUSINESS_GET_DIRECT_DEBITS to use this endpoint.


<h3 id="list-all-direct-debits-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|mandateUuid|query|string|true|The mandate UUID to retrieve|

> Example responses

> 200 Response

```json
{
  "total": 1,
  "directdebits": [
    {
      "directDebitUuid": "42de0705-e3f1-44fa-8c41-79973eb80eb2",
      "currency": {
        "code": "EUR",
        "description": "Euro"
      },
      "status": "RECEIVED",
      "type": "FIRST_COLLECTION",
      "mandateUUid": "f171b143-e3eb-47de-85a6-1c1f1108c701",
      "originatorReference": "VODA-123456",
      "originatorName": "Vodafone PLC",
      "originatorAlias": "Three",
      "directDebitReference": "VODA-ABC453-1",
      "targetIcan": 42,
      "targetPayeeId": 12,
      "isDDIC": false,
      "amount": 100,
      "schemeRejectReason": "eg. Instruction cancelled by payer",
      "schemeRejectReasonCode": "for BACS (ARUDD) 0|1|2|3|5|6|7|8|9|A|B",
      "lastUpdated": "2016-12-15T22:56:05.937Z",
      "dateCreated": "2016-12-15T22:56:05.937Z"
    }
  ]
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="list-all-direct-debits-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Retrieve all direct debit payments associated with a direct debit mandate.|Inline|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="list-all-direct-debits-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|total|integer(int64)|false|none|Number of direct debits found|
|directdebits|[[DirectDebit](#schemadirectdebit)]|false|none|none|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Get the details of a direct debit

<a id="opIdgetDirectDebitByUuid"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/directdebits/4ADFB67A-0F5B-4A9A-9D74-34437250045C \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v1/directdebits/{directDebitUuid}`

This endpoint will retrieve all details of a single direct debit collection/payment, whether successful or not. You will need to enable PERM_BUSINESS_GET_DIRECT_DEBIT to use this endpoint.


<h3 id="get-the-details-of-a-direct-debit-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|directDebitUuid|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "directDebitUuid": "42de0705-e3f1-44fa-8c41-79973eb80eb2",
  "currency": {
    "code": "EUR",
    "description": "Euro"
  },
  "status": "RECEIVED",
  "type": "FIRST_COLLECTION",
  "mandateUUid": "f171b143-e3eb-47de-85a6-1c1f1108c701",
  "originatorReference": "VODA-123456",
  "originatorName": "Vodafone PLC",
  "originatorAlias": "Three",
  "directDebitReference": "VODA-ABC453-1",
  "targetIcan": 42,
  "targetPayeeId": 12,
  "isDDIC": false,
  "amount": 100,
  "schemeRejectReason": "eg. Instruction cancelled by payer",
  "schemeRejectReasonCode": "for BACS (ARUDD) 0|1|2|3|5|6|7|8|9|A|B",
  "lastUpdated": "2016-12-15T22:56:05.937Z",
  "dateCreated": "2016-12-15T22:56:05.937Z"
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="get-the-details-of-a-direct-debit-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Retrieve all details of a single direct debit collection/payment|[DirectDebit](#schemadirectdebit)|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="get-the-details-of-a-direct-debit-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Reject a direct debit

<a id="opIdrejectDirectDebit"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/directdebits/4ADFB67A-0F5B-4A9A-9D74-34437250045C/reject \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /v1/directdebits/{directDebitUuid}/reject`

This endpoint allows you to reject a direct debit payment where the status is still set to RECEIVED. You will need to enable PERM_BUSINESS_POST_DIRECT_DEBIT_REJECT to use this endpoint.


<h3 id="reject-a-direct-debit-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|directDebitUuid|path|string|true|none|

> Example responses

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="reject-a-direct-debit-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|204 no content|None|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="reject-a-direct-debit-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## List all direct debit mandates

<a id="opIdgetDirectDebitMandates"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/mandates \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v1/mandates`

This endpoint will list all mandates on your Fire account. You will need to enable PERM_BUSINESS_GET_MANDATES to use this endpoint.


> Example responses

> 200 Response

```json
{
  "total": 1,
  "mandates": [
    {
      "mandateUuid": "28d627c3-1889-44c8-ae59-6f6b20239260",
      "currency": {
        "code": "EUR",
        "description": "Euro"
      },
      "status": "RECIEVED",
      "originatorReference": "VODA-123456",
      "originatorName": "Vodafone PLC",
      "originatorAlias": "Vodaphone PLC",
      "originatorLogoUrlSmall": "originatorLogoSmall",
      "originatorLogoUrlLarge": "originatorLogoLarge",
      "mandateReference": "CRZ-102190123",
      "alias": "Vodaphone",
      "targetIcan": 1,
      "numberOfDirectDebitCollected": 2,
      "valueOfDirectDebitCollected": 2,
      "latestDirectDebitAmount": 2,
      "latestDirectDebitDate": "2016-12-15T22:56:05.937Z",
      "fireRejectionReason": "ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS",
      "schemeCancelReason": "e.g. Instruction cancelled by payer",
      "schemeCancelReasonCode": "For BACS (ADDACS) - 0|1|2|3|B|C|D|E|R",
      "lastUpdated": "2016-12-15T22:56:05.937Z",
      "dateCreated": "2016-12-15T22:56:05.937Z",
      "dateCompleted": "2016-12-15T22:56:05.937Z",
      "dateCancelled": "2016-12-15T22:56:05.937Z"
    }
  ]
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="list-all-direct-debit-mandates-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|List all direct debit mandates.|Inline|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="list-all-direct-debit-mandates-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|total|integer(int64)|false|none|Number of direct debits found|
|mandates|[[Mandate](#schemamandate)]|false|none|none|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Get the details of a direct debit mandate

<a id="opIdgetMandate"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/mandates/4ADFB67A-0F5B-4A9A-9D74-34437250045C \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v1/mandates/{mandateUuid}`

This endpoint will allow you to retrieve all details for a direct debit mandate. You will need to enable PERM_BUSINESS_GET_MANDATE to use this endpoint.


<h3 id="get-the-details-of-a-direct-debit-mandate-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|mandateUuid|path|string|true|none|

> Example responses

> 200 Response

```json
{
  "mandateUuid": "28d627c3-1889-44c8-ae59-6f6b20239260",
  "currency": {
    "code": "EUR",
    "description": "Euro"
  },
  "status": "RECIEVED",
  "originatorReference": "VODA-123456",
  "originatorName": "Vodafone PLC",
  "originatorAlias": "Vodaphone PLC",
  "originatorLogoUrlSmall": "originatorLogoSmall",
  "originatorLogoUrlLarge": "originatorLogoLarge",
  "mandateReference": "CRZ-102190123",
  "alias": "Vodaphone",
  "targetIcan": 1,
  "numberOfDirectDebitCollected": 2,
  "valueOfDirectDebitCollected": 2,
  "latestDirectDebitAmount": 2,
  "latestDirectDebitDate": "2016-12-15T22:56:05.937Z",
  "fireRejectionReason": "ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS",
  "schemeCancelReason": "e.g. Instruction cancelled by payer",
  "schemeCancelReasonCode": "For BACS (ADDACS) - 0|1|2|3|B|C|D|E|R",
  "lastUpdated": "2016-12-15T22:56:05.937Z",
  "dateCreated": "2016-12-15T22:56:05.937Z",
  "dateCompleted": "2016-12-15T22:56:05.937Z",
  "dateCancelled": "2016-12-15T22:56:05.937Z"
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="get-the-details-of-a-direct-debit-mandate-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Retrieve all details for a direct debit mandate.|[Mandate](#schemamandate)|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="get-the-details-of-a-direct-debit-mandate-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Update direct debit mandate alias

<a id="opIdupdateMandateAlias"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/mandates/4ADFB67A-0F5B-4A9A-9D74-34437250045C \
  -X PUT \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "alias": "Mandate1"
  }'
```

`PUT /v1/mandates/{mandateUuid}`

This endpoint allows you to update Direct Debit Mandate Alias. You will need to enable PERM_BUSINESS_PUT_MANDATE to use this endpoint.


> Body parameter

```json
{
  "alias": "Mandate1"
}
```

<h3 id="update-direct-debit-mandate-alias-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|mandateUuid|path|string|true|none|
|body|body|[Alias](#schemaalias)|true|Alias to update the mandate to|
|» alias|body|string|false|The alias of the mandate|

> Example responses

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="update-direct-debit-mandate-alias-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|204 no content|None|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="update-direct-debit-mandate-alias-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Cancel a direct debit mandate

<a id="opIdcancelMandateByUuid"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/mandates/4ADFB67A-0F5B-4A9A-9D74-34437250045C/cancel \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /v1/mandates/{mandateUuid}/cancel`

This endpoint allows you to cancel a direct debit mandate. You will need to enable PERM_BUSINESS_POST_MANDATE_CANCEL to use this endpoint.


<h3 id="cancel-a-direct-debit-mandate-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|mandateUuid|path|string|true|none|

> Example responses

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="cancel-a-direct-debit-mandate-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|204 no content|None|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="cancel-a-direct-debit-mandate-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Activate a direct debit mandate

<a id="opIdactivateMandate"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/mandates/4ADFB67A-0F5B-4A9A-9D74-34437250045C/activate \
  -X POST \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`POST /v1/mandates/{mandateUuid}/activate`

This endpoint can only be used to activate a direct debit mandate when it is in the status REJECT_REQUESTED (even if the account has direct debits disabled). This action will also enable the account for direct debits if it was previously set to be disabled. You will need to enable PERM_BUSINESS_POST_MANDATE_ACTIVATE to use this endpoint.


<h3 id="activate-a-direct-debit-mandate-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|mandateUuid|path|string|true|none|

> Example responses

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="activate-a-direct-debit-mandate-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|204|No Content|204 no content|None|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="activate-a-direct-debit-mandate-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

<h1 id="fire-financial-services-business-api-api-and-webhooks">API and Webhooks</h1>

Manage your API Applications and Webhooks

## Send test webhooks

<a id="opIdsendTestWebhook"></a>

> Code samples

```bash
curl https://api.fire.com/business/v2/webhooks/32/events/CARD_AUTHORISATION/test \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v2/webhooks/{webhookId}/events/{event}/test`

This endpoint sends a test webhook response for a selected event to the chosen URL. You will need to enable PERM_BUSINESS_GET_WEBHOOK_EVENT_TEST to use this endpoint.

<h3 id="send-test-webhooks-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|webhookId|path|integer(int64)|true|none|
|event|path|string|true|none|

#### Enumerated Values

|Parameter|Value|
|---|---|
|event|LODGEMENT_RECEIVED|
|event|PAYMENT_RECEIVED|
|event|PAYMENT_REQUEST_PAYMENT_RECEIVED|
|event|ACCOUNT_CREATED|
|event|CARD_CREATED|
|event|CARD_AUTHORISATION|
|event|CARD_SETTLEMENT|
|event|PAYMENT_REQUEST_PAYMENT_AUTHORISED|
|event|PIS_LODGEMENT_RECEIVED|

> Example responses

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="send-test-webhooks-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Webhook test sent.|None|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="send-test-webhooks-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## List all webhooks

<a id="opIdgetWebhookEvents"></a>

> Code samples

```bash
curl https://api.fire.com/business/v2/webhooks \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v2/webhooks`

This endpoint lists all webhooks on your Fire account. You will need to enable PERM_BUSINESS_GET_WEBHOOKS to use this endpoint.

> Example responses

> 200 Response

```json
[
  {
    "webhook": {
      "id": 411,
      "businessId": 543,
      "webhookUrl": "https://webhook.site/756b7f6b-8c05-4067-93cd-d1cbca824e99",
      "failedSendingCounter": 24
    },
    "events": [
      "CARD_AUTHORISATION"
    ]
  }
]
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="list-all-webhooks-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|An object of information about your webhooks|Inline|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="list-all-webhooks-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[WebhookEvent](#schemawebhookevent)]|false|none|none|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## List all API applications

<a id="opIdgetApiApplications"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/apps \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v1/apps`

This endpoint returns a list of API applications created under your Fire account. You will need to enable PERM_BUSINESS_GET_APPS to use this endpoint.

> Example responses

> 200 Response

```json
{
  "applications": [
    {
      "applicationId": 2404,
      "name": "Account Information Test",
      "clientId": "G0919C06D23D-362A-H5D3-E76D8687D6AE",
      "refreshToken": "9C332CF3-1687-4548-8E0E-55E4F0599800",
      "enabled": true,
      "numberOfApprovalsRequired": 1,
      "numberOfPaymentApprovalsRequired": 1,
      "numberOfPayeeApprovalsRequired": 1,
      "isPayeeCheckEnabled": true
    }
  ]
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="list-all-api-applications-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Successful response|Inline|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="list-all-api-applications-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|applications|[[Application](#schemaapplication)]|false|none|none|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Create an API Application

<a id="opIdcreateApiApplication"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/apps \
  -X POST \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}" \
  -d '{
    "applicationName": "Batch Processing API",
    "numberOfPaymentApprovalsRequired": 1,
    "numberOfPayeeApprovalsRequired": 1,
    "isPayeeCheckEnabled": true,
    "permissions": [
      "PERM_BUSINESS_POST_PAYMENT_REQUEST",
      "PERM_BUSINESS_GET_ASPSPS"
    ]
  }'
```

`POST /v1/apps`

This endpoint will create a new API Application on your Fire account with your chosen specified permissions. Please note that if there is no batch approval permissions included, the approval fields must be set to null. You will need to enable PERM_BUSINESS_POST_APPS to use this endpoint.

> Body parameter

```json
{
  "applicationName": "Batch Processing API",
  "numberOfPaymentApprovalsRequired": 1,
  "numberOfPayeeApprovalsRequired": 1,
  "isPayeeCheckEnabled": true,
  "permissions": [
    "PERM_BUSINESS_POST_PAYMENT_REQUEST",
    "PERM_BUSINESS_GET_ASPSPS"
  ]
}
```

<h3 id="create-an-api-application-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|[NewApiApplication](#schemanewapiapplication)|true|Details of the new API Application|
|» applicationName|body|string|false|A name for the API Application to help you identify it|
|» numberOfPaymentApprovalsRequired|body|integer|false|Number of approvals required to process a payment in a batch|
|» numberOfPayeeApprovalsRequired|body|integer|false|Number of approvals required to create a payee in a batch|
|» isPayeeCheckEnabled|body|boolean|false|This is whether or not Verfication of Payee checks are required for SEPA payments before a batch can be submitted.|
|» permissions|body|[string]|false|The list of permissions required|

> Example responses

> 201 Response

```json
{
  "clientId": "G0919C06D23D-362A-H5D3-E76D8687D6AE",
  "refreshToken": "9C332CF3-1687-4548-8E0E-55E4F0599800",
  "clientKey": "4ADFB67A-0F5B-4A9A-9D74-34437250045C"
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="create-an-api-application-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|201|Created|API Application created successfully|[AppCreated](#schemaappcreated)|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="create-an-api-application-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## List all permissions for an API application

<a id="opIdgetPermissions"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/apps/0/permissions \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v1/apps/{applicationId}/permissions`

This endpoint will return all permissions you selected for a specific API application on your Fire account. You will need to enable PERM_BUSINESS_GET_APP_PERMISSIONS to use this endpoint.

<h3 id="list-all-permissions-for-an-api-application-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|applicationId|path|integer(int64)|true|none|

> Example responses

> 200 Response

```json
{
  "permissions": [
    {
      "name": "PERM_BUSINESS_GET_ACCOUNT",
      "requiresElevatedPrivilege": true
    }
  ]
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="list-all-permissions-for-an-api-application-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|An array of permission objects.|Inline|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="list-all-permissions-for-an-api-application-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|permissions|[[Permission](#schemapermission)]|false|none|none|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## List all permissions for API applications

<a id="opIdgetAllPermissions"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/apps/permissions \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v1/apps/permissions`

This endpoint will list all permissions available for any API application you have created on your Fire account. You will need to enable PERM_BUSINESS_GET_APPS_PERMISSIONS to use this endpoint.

> Example responses

> 200 Response

```json
{
  "permissions": [
    {
      "name": "PERM_BUSINESS_GET_ACCOUNT",
      "requiresElevatedPrivilege": true
    }
  ]
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="list-all-permissions-for-api-applications-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|An array of permission objects.|Inline|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="list-all-permissions-for-api-applications-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|permissions|[[Permission](#schemapermission)]|false|none|none|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

<h1 id="fire-financial-services-business-api-profile-management">Profile Management</h1>

Manage and view your users and fees.

## List all limits

<a id="opIdgetLimits"></a>

> Code samples

```bash
curl https://api.fire.com/business/v2/limits \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v2/limits`

This endpoint returns an array of limit information. You will need to enable PERM_BUSINESS_GET_LIMITS to use this endpoint.

> Example responses

> 200 Response

```json
{
  "limitType": "STATIC_MONETARY",
  "level": {
    "type": "SERVICE",
    "service": "CREATE_CARD"
  },
  "country": {
    "code": "GB",
    "description": "United Kingdom"
  },
  "currency": {
    "code": "EUR",
    "description": "Euro"
  },
  "value": 0,
  "remainingValue": 0
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="list-all-limits-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|An object of limit information|[Limit](#schemalimit)|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="list-all-limits-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## List all users

<a id="opIdgetUsers"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/users \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v1/users`

This endpoint will retrieve the details of all Fire users on your account. You will need to enable PERM_BUSINESS_GET_USERS to use this endpoint.

> Example responses

> 200 Response

```json
[
  {
    "id": 14059,
    "emailAddress": "user@example.com",
    "firstName": "Colm",
    "lastName": "User",
    "mobileNumber": "+353871234567",
    "role": "ADMIN",
    "status": "LIVE",
    "lastlogin": "2012-01-20T11:21:35.000Z",
    "userCvl": "FULL",
    "mobileApplicationDetails": {
      "businessUserId": "14059",
      "mobileApplicationId": "18967",
      "clientID": "EBB10F29-A653-4DBA-9C8C-BA79F72F78B0",
      "status": "LIVE",
      "deviceName": "iPhone",
      "OS": "Android",
      "deviceOSVersion": "14.4"
    }
  }
]
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="list-all-users-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|List of all Users.|Inline|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="list-all-users-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[User](#schemauser)]|false|none|none|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Get the details of a user

<a id="opIdgetUser"></a>

> Code samples

```bash
curl https://api.fire.com/business/v1/users/14059 \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v1/users/{userId}`

This endpoint will retrieve the details of a specific Fire user. You will need to enable PERM_BUSINESS_GET_USER to use this endpoint.

<h3 id="get-the-details-of-a-user-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|userId|path|integer(int64)|true|none|

> Example responses

> 200 Response

```json
{
  "id": 14059,
  "emailAddress": "user@example.com",
  "firstName": "Colm",
  "lastName": "User",
  "mobileNumber": "+353871234567",
  "role": "ADMIN",
  "status": "LIVE",
  "lastlogin": "2012-01-20T11:21:35.000Z",
  "userCvl": "FULL",
  "mobileApplicationDetails": {
    "businessUserId": "14059",
    "mobileApplicationId": "18967",
    "clientID": "EBB10F29-A653-4DBA-9C8C-BA79F72F78B0",
    "status": "LIVE",
    "deviceName": "iPhone",
    "OS": "Android",
    "deviceOSVersion": "14.4"
  }
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="get-the-details-of-a-user-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|Unique information about a User.|[User](#schemauser)|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="get-the-details-of-a-user-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiError](#schemaapierror)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Get the address of a user

<a id="opIdgetUserAddress"></a>

> Code samples

```bash
curl https://api.fire.com/business/v2/users/14059/address \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v2/users/{userId}/address`

This endpoint will return the address of a specific Fire user. You will need to enable PERM_BUSINESS_GET_USER_ADDRESS to use this endpoint.

<h3 id="get-the-address-of-a-user-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|userId|path|integer(int64)|true|none|

> Example responses

> 200 Response

```json
{
  "type": "HOME",
  "address1": "1, Road 1",
  "city": "Dublin",
  "country": {
    "code": "GB",
    "description": "United Kingdom"
  },
  "postcode": "D01 E100"
}
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="get-the-address-of-a-user-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A user's address|[Address](#schemaaddress)|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="get-the-address-of-a-user-responseschema">Response Schema</h3>

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

## Get service Fees and info

<a id="opIdgetServiceFees"></a>

> Code samples

```bash
curl https://api.fire.com/business/v2/services \
  -H 'Accept: application/json' \
  -H "Authorization: Bearer ${ACCESS_TOKEN}"
```

`GET /v2/services`

This endpoint returns an array of the services and fees associated with them. You will need to enable PERM_BUSINESS_GET_SERVICES to use this endpoint.

> Example responses

> 200 Response

```json
[
  {
    "service": "PAYMENT",
    "currency": {
      "code": "EUR",
      "description": "Euro"
    },
    "feeRule": {
      "feeRuleId": 25816,
      "fixedAmount": 29
    }
  }
]
```

> 400 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 401 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

> 403 Response

```json
{
  "errors": [
    {
      "code": 50051,
      "message": "Sorry, we are unable to proceed with your request."
    }
  ]
}
```

<h3 id="get-service-fees-and-info-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|An object of services information|Inline|
|400|Bad Request|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|401|Unauthorized|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|
|403|Forbidden|An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.|Inline|

<h3 id="get-service-fees-and-info-responseschema">Response Schema</h3>

Status Code **200**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*anonymous*|[[BusinessService](#schemabusinessservice)]|false|none|none|

Status Code **400**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **401**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

Status Code **403**

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|errors|[[ApiErrorV2](#schemaapierrorv2)]|false|none|none|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

<h1 id="fire-financial-services-business-api-webhooks">Webhooks</h1>

## Event Webhook

`POST webhook`

Webhooks allow you to be notified of events as they happen on your Fire accounts. The below sample response shows how a webhook from Fire will arrive at your server. See our 'Webhooks' guide for more detailed information.

> Body parameter

```text
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWV9.TJVA95OrM7E2cBab30RMHrHDcEfxjoYZgeFONFh7HgQ
```

<h3 id="event-webhook-parameters">Parameters</h3>

|Name|In|Type|Required|Description|
|---|---|---|---|---|
|body|body|string|true|none|

<h3 id="event-webhook-responses">Responses</h3>

|Status|Meaning|Description|Schema|
|---|---|---|---|
|200|OK|A 200 response is required from your server. Returns a 200 response to indicate that the data was received successfully.|None|

<aside class="warning">
To perform this operation, you must be authenticated by means of one of the following methods:
bearerAuth
</aside>

# Schemas

<h2 id="tocS_Account">Account</h2>
<!-- backwards compatibility -->
<a id="schemaaccount"></a>
<a id="schema_Account"></a>
<a id="tocSaccount"></a>
<a id="tocsaccount"></a>

```json
{
  "ican": 42,
  "name": "Main Account",
  "colour": "ORANGE",
  "currency": {
    "code": "EUR",
    "description": "Euro"
  },
  "balance": 23950,
  "status": "LIVE",
  "cbic": "CPAYIE2D",
  "ciban": "IE54CPAY99119911111111",
  "cnsc": "232221",
  "ccan": "11111111",
  "defaultAccount": true,
  "directDebitsAllowed": false,
  "fopOnly": false
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|ican|integer(int64)|false|none|identifier for the fire.com account (assigned by fire.com)|
|name|string|false|none|the name the user gives to the account to help them identify it.|
|colour|string|false|none|**Deprecated.** Internal Use|
|currency|[Currency](#schemacurrency)|false|none|The currency.|
|balance|integer(int64)|false|none|the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).|
|status|string|false|none|Live accounts can be used as normal. Migrated accounts were used before Brexit and are read-only.|
|cbic|string|false|none|the BIC of the account (provided if currency is EUR).|
|ciban|string|false|none|the IBAN of the account (provided if currency is EUR).|
|cnsc|string|false|none|the Sort Code of the account.|
|ccan|string|false|none|the Account Number of the account.|
|defaultAccount|boolean|false|none|true if this is the default account for this currency. This will be the account that general fees are taken from (as opposed to per-transaction fees).|
|directDebitsAllowed|boolean|false|none|Whether or not direct debits can be set up on this account.|
|fopOnly|boolean|false|none|Indicates that this account is for collecting Fire Open Payments only. All other payments to this account will be returned.|

#### Enumerated Values

|Property|Value|
|---|---|
|status|LIVE|
|status|BREXIT_MIGRATED|

<h2 id="tocS_NewAccount">NewAccount</h2>
<!-- backwards compatibility -->
<a id="schemanewaccount"></a>
<a id="schema_NewAccount"></a>
<a id="tocSnewaccount"></a>
<a id="tocsnewaccount"></a>

```json
{
  "accountName": "Operating Account",
  "currency": "EUR",
  "acceptFeesAndCharges": true
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|accountName|string|false|none|Name to give the new account|
|currency|string|false|none|The currency of the new account|
|acceptFeesAndCharges|boolean|false|none|a field to indicate you accept the fee for a new account|

#### Enumerated Values

|Property|Value|
|---|---|
|currency|EUR|
|currency|GBP|

<h2 id="tocS_Transaction">Transaction</h2>
<!-- backwards compatibility -->
<a id="schematransaction"></a>
<a id="schema_Transaction"></a>
<a id="tocStransaction"></a>
<a id="tocstransaction"></a>

```json
{
  "txnId": 30157,
  "refId": 26774,
  "ican": 1951,
  "currency": {
    "code": "EUR",
    "description": "Euro"
  },
  "amountBeforeCharges": 5000,
  "feeAmount": 0,
  "taxAmount": 0,
  "amountAfterCharges": 5000,
  "balance": 8500,
  "myRef": "Transfer to main account",
  "yourRef": "From John Smith",
  "date": "2021-04-13T11:06:32.437Z",
  "paymentRequestPublicCode": "1abcdefg",
  "card": {
    "cardId": 0,
    "provider": "string",
    "alias": "string",
    "maskedPan": "string",
    "embossCardName": "string",
    "embossBusinessName": "string",
    "expiryDate": "1970-01-01T00:00:00Z"
  },
  "type": "WITHDRAWAL",
  "dateAcknowledged": "2021-04-13T11:06:32.437Z",
  "fxTradeDetails": {
    "buyCurrency": "GBP",
    "sellCurrency": "EUR",
    "fixedSide": "SELL",
    "buyAmount": 359,
    "sellAmount": 500,
    "rate4d": 7180,
    "provider": "TCC"
  },
  "batchItemDetails": {
    "batchPublicUuid": "F2AF3F2B-4406-4199-B249-B354F2CC6019",
    "batchItemPublicUuid": "F2AF3F2B-4406-4199-B249-B354F2CC6019",
    "batchName": "Payroll 2022-11",
    "jobNumber": "2018-01-PR"
  },
  "directDebitDetails": {
    "directDebitUuid": "42de0705-e3f1-44fa-8c41-79973eb80eb2",
    "mandateUUid": "f171b143-e3eb-47de-85a6-1c1f1108c701",
    "originatorReference": "VODA-123456",
    "originatorName": "Vodafone PLC",
    "originatorAlias": "Three",
    "directDebitReference": "VODA-ABC453-1",
    "originatorLogoUrlSmall": "https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png",
    "originatorLogoUrlLarge": "https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png",
    "mandateReference": "CRZ-102190123",
    "mandateUuid": "28d627c3-1889-44c8-ae59-6f6b20239260"
  },
  "proprietarySchemeDetails": [
    {
      "type": "SCT",
      "data": "remittanceInfoUnstructured^FIRE440286865OD1|instructionId^O223151336499079"
    }
  ],
  "relatedParty": {
    "type": "FIRE_ACCOUNT",
    "account": {
      "id": 42,
      "alias": "Main Account",
      "bic": "CPAYIE2D",
      "iban": "IE54CPAY99119911111111",
      "nsc": "232221",
      "accountNumber": "11111111"
    }
  },
  "eventUuid": "42de0705-e3f1-44fa-8c41-79973eb80eb2"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|txnId|integer(int64)|false|none|The id of this side of the transaction (each transaction has two sides - a to and a from). This is used to get the details of the transaction.|
|refId|integer(int64)|false|none|The id of the transaction.|
|ican|integer(int64)|false|none|identifier for the fire.com account (assigned by fire.com) This field is only used in the condensed version.|
|currency|[Currency](#schemacurrency)|false|none|The currency.|
|amountBeforeCharges|integer(int64)|false|none|Amount of the transaction before the fees and taxes were applied.|
|feeAmount|integer(int64)|false|none|The amount of the fee, if any.|
|taxAmount|integer(int64)|false|none|The amount of the tax, if any (e.g. Stamp duty for ATM transactions)|
|amountAfterCharges|integer(int64)|false|none|Net amount lodged or taken from the account after fees and charges were applied.|
|balance|integer(int64)|false|none|the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).|
|myRef|string|false|none|The comment/reference on the transaction|
|yourRef|string|false|none|The comment/reference on the transaction that appears on the recipients statement. Only for withdrawals|
|date|string(date-time)|false|none|Date of the transaction|
|paymentRequestPublicCode|string|false|none|(FOP payments only) The FOP Payment Code that was used to make this payment.|
|card|[RelatedCard](#schemarelatedcard)|false|none|Details of the card used (if applicable)|
|type|string|false|none|The type of the transaction:<br>* `LODGEMENT` - Bank Transfer received<br>* `PIS_LODGEMENT` - Fire Open Payments Lodgement received<br>* `MANUAL_TRANSFER` - Manual Transfer to<br>* `WITHDRAWAL` - Bank Transfer sent<br>* `REVERSAL` - Credit Reversal<br>* `DIRECT_DEBIT` - A direct debit.<br>* `DIRECT_DEBIT_REPRESENTED` - A Direct Debit that was requested again after initially failing.<br>* `DIRECT_DEBIT_REFUND` - A refund of a Direct debit.<br>* `INTERNAL_TRANSFER_TO` - Internal Transfer sent (between two of my accounts of the same currency)<br>* `INTERNAL_TRANSFER_FROM` - Internal Transfer received (between two of my accounts of the same currency)<br>* `WITHDRAWAL_RETURNED` - Bank Transfer sent returned<br>* `LODGEMENT_REVERSED` - Bank Transfer received returned<br>* `FX_INTERNAL_TRANSFER_FROM` - FX Internal Transfer received (between two of my accounts of different currency)<br>* `FX_INTERNAL_TRANSFER_TO` - FX Internal Transfer sent (between two of my accounts of different currency)<br>* `CREATE_CARD` - The fee taken when a debit card is issued.<br>* `ADD_ACCOUNT` - The fee taken when an account is created.<br>* `CREATE_ADDITIONAL_USER` - The fee taken when an additional user is created.       <br>* `CARD_POS_CONTACT_DEBIT` - Card used in store; read by magnetic stripe or pin<br>* `CARD_POS_CONTACT_CREDIT` - Card used in store; read by magnetic stripe or pin<br>* `CARD_POS_CONTACTLESS_DEBIT` - Card used in store; read by NFC<br>* `CARD_POS_CONTACTLESS_CREDIT` - Card used in store; read by NFC<br>* `CARD_ECOMMERCE_DEBIT` - Card used on the internet<br>* `CARD_ECOMMERCE_CREDIT` - Card used on the internet<br>* `CARD_ATM_DEBIT` - Card used in an ATM<br>* `CARD_ATM_CREDIT` - Card used in an ATM<br>* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT` - Card used in store in non-processing currency; read by magnetic stripe or pin<br>* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT` - Card used in store in non-processing currency; read by magnetic stripe or pin<br>* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT` - Card used in store in non-processing currency; read by NFC<br>* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT` - Card used in store in non-processing currency; read by NFC<br>* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT	` - Card used on the internet in non-processing currency<br>* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT` - Card used on the internet in non-processing currency<br>* `CARD_INTERNATIONAL_ATM_DEBIT` - Card used in an ATM in non-processing currency<br>* `CARD_INTERNATIONAL_ATM_CREDIT` - Card used in an ATM in non-processing currency<br>* `CARD_POS_CONTACT_DEBIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed<br>* `CARD_POS_CONTACT_CREDIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed<br>* `CARD_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store; read by NFC - reversed<br>* `CARD_POS_CONTACTLESS_CREDIT_REVERSAL` - Card used in store; read by NFC - reversed<br>* `CARD_ECOMMERCE_DEBIT_REVERSAL	` - Card used on the internet - reversed<br>* `CARD_ECOMMERCE_CREDIT_REVERSAL` - Card used on the internet - reversed<br>* `CARD_ATM_DEBIT_REVERSAL` - Card used in an ATM - reversed<br>* `CARD_ATM_CREDIT_REVERSAL` - Card used in an ATM - reversed<br>* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed<br>* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed<br>* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed<br>* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT_REVERSAL` - One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.<br>* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed<br>* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed<br>* `CARD_INTERNATIONAL_ATM_DEBIT_REVERSAL` - Card used on the internet in non-processing currency - reversed<br>* `CARD_INTERNATIONAL_ATM_CREDIT_REVERSAL` - Card used on the internet in non-processing currency - reversed<br>|
|dateAcknowledged|string(date-time)|false|none|none|
|fxTradeDetails|[FxTrade](#schemafxtrade)|false|none|Details of the FX trade (if applicable)|
|batchItemDetails|[BatchItemDetails](#schemabatchitemdetails)|false|none|Details of the batch run if this transaction was part of a batch.|
|directDebitDetails|[DirectDebitDetails](#schemadirectdebitdetails)|false|none|Details of the direct debit (if applicable)|
|proprietarySchemeDetails|[ProprietarySchemeDetails](#schemaproprietaryschemedetails)|false|none|Extra details about the transaction based on the scheme used to make the payment.|
|relatedParty|[RelatedParty](#schemarelatedparty)|false|none|Details of the related third party involved in the transaction.|
|eventUuid|string|false|none|An internal Fire reference for the transaction (UUID)|

<h2 id="tocS_AccessToken">AccessToken</h2>
<!-- backwards compatibility -->
<a id="schemaaccesstoken"></a>
<a id="schema_AccessToken"></a>
<a id="tocSaccesstoken"></a>
<a id="tocsaccesstoken"></a>

```json
{
  "businessId": 248,
  "apiApplicationId": 433,
  "expiry": "2020-10-22T07:48:56.460Z",
  "permissions": [
    "PERM_BUSINESSES_GET_ACCOUNTS",
    "PERM_BUSINESSES_GET_ACCOUNT_TRANSACTIONS"
  ],
  "accessToken": "4ADFB67A-0F5B-4A9A-9D74-34437250045C"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|businessId|integer(int64)|false|none|The business ID for the business.|
|apiApplicationId|integer(int64)|false|none|The ID of the application you are using.|
|expiry|string(date-time)|false|none|The expiry date and time for this token (ISO-8601).|
|permissions|[string]|false|none|The permissions assigned to the Access Token as an array of strings. This provides information on what API access it is allowed. See the section on Scope below.|
|accessToken|string|false|none|The App Bearer Access Token you can use in further API calls.|

<h2 id="tocS_Application">Application</h2>
<!-- backwards compatibility -->
<a id="schemaapplication"></a>
<a id="schema_Application"></a>
<a id="tocSapplication"></a>
<a id="tocsapplication"></a>

```json
{
  "applicationId": 2404,
  "name": "Account Information Test",
  "clientId": "G0919C06D23D-362A-H5D3-E76D8687D6AE",
  "refreshToken": "9C332CF3-1687-4548-8E0E-55E4F0599800",
  "enabled": true,
  "numberOfApprovalsRequired": 1,
  "numberOfPaymentApprovalsRequired": 1,
  "numberOfPayeeApprovalsRequired": 1,
  "isPayeeCheckEnabled": true
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|applicationId|integer(int64)|false|none|This is the ID number of the API application|
|name|string|false|none|This is the name given to the API application by the fire.com user|
|clientId|string|false|none|This is the ID of client associated with the application|
|refreshToken|string|false|none|This is the refresh token associated with the application|
|enabled|boolean|false|none|This is whether or not the application is enabled for usage|
|numberOfApprovalsRequired|integer(int64)|false|none|This is the number of approvals required for any application actions. Only for applications with batch payment permissions enabled.|
|numberOfPaymentApprovalsRequired|integer(int64)|false|none|This is number of approvals required for any payment batches. Only for applications with batch payment permissions enabled.|
|numberOfPayeeApprovalsRequired|integer(int64)|false|none|This is the number of approvals required for Payees. Only for applications with batch payment permissions enabled.|
|isPayeeCheckEnabled|boolean|false|none|This is whether or not Verfication of Payee checks are required for SEPA payments before a batch can be submitted.|

<h2 id="tocS_Aspsp">Aspsp</h2>
<!-- backwards compatibility -->
<a id="schemaaspsp"></a>
<a id="schema_Aspsp"></a>
<a id="tocSaspsp"></a>
<a id="tocsaspsp"></a>

```json
{
  "aspspUuid": "4ADFB67A-0F5B-4A9A-9D74-34437250045C",
  "alias": "Demo Bank",
  "logoUrl": "https://assets.fire.com/pisp/demo.svg",
  "country": {
    "code": "GB",
    "description": "United Kingdom"
  },
  "currency": {
    "code": "EUR",
    "description": "Euro"
  },
  "dateCreated": "2019-08-22T07:48:56.460Z",
  "lastUpdated": "2019-08-22T07:48:56.460Z"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|aspspUuid|string|false|none|The UUID associated with the ASPSP / bank.|
|alias|string|false|none|The name of the ASPSP / bank.|
|logoUrl|string|false|none|A link to the ASPSP / bank's logo in SVG format.|
|country|object|false|none|none|
|currency|object|false|none|The currency.|
|dateCreated|string(date-time)|false|none|The date the ASPSP / bank was created.|
|lastUpdated|string(date-time)|false|none|The date the ASPSP / bank was last updated.|

<h2 id="tocS_NewBatchItemResponse">NewBatchItemResponse</h2>
<!-- backwards compatibility -->
<a id="schemanewbatchitemresponse"></a>
<a id="schema_NewBatchItemResponse"></a>
<a id="tocSnewbatchitemresponse"></a>
<a id="tocsnewbatchitemresponse"></a>

```json
{
  "batchItemUuid": "fba4a76a-ce51-4fc1-b562-98ec01299e4d"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|batchItemUuid|string|false|none|A Batch Item UUID for this item. Note* Do not confuse this for BatchUuid when submitting a batch.|

<h2 id="tocS_ApiError">ApiError</h2>
<!-- backwards compatibility -->
<a id="schemaapierror"></a>
<a id="schema_ApiError"></a>
<a id="tocSapierror"></a>
<a id="tocsapierror"></a>

```json
{
  "code": 50051,
  "message": "Sorry, we are unable to proceed with your request."
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|integer(int64)|false|none|Error Code|
|message|string|false|none|The error message|

<h2 id="tocS_BatchApprover">BatchApprover</h2>
<!-- backwards compatibility -->
<a id="schemabatchapprover"></a>
<a id="schema_BatchApprover"></a>
<a id="tocSbatchapprover"></a>
<a id="tocsbatchapprover"></a>

```json
{
  "approvals": [
    {
      "userId": 3138,
      "emailAddress": "jane.doe@example.com",
      "firstName": "Jane",
      "lastName": "Doe",
      "mobileNumber": 353871234567,
      "status": "PENDING_APPROVAL",
      "lastUpdated": "2021-04-04T10:48:53.540Z"
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|approvals|[object]|false|none|none|

<h2 id="tocS_AuthenticationData">AuthenticationData</h2>
<!-- backwards compatibility -->
<a id="schemaauthenticationdata"></a>
<a id="schema_AuthenticationData"></a>
<a id="tocSauthenticationdata"></a>
<a id="tocsauthenticationdata"></a>

```json
{
  "clientId": "4ADFB67A-0F5B-4A9A-9D74-34437250045C",
  "refreshToken": "4ADFB67A-0F5B-4A9A-9D74-34437250045C",
  "nonce": 728345638475,
  "grantType": "AccessToken",
  "clientSecret": "4ADFB67A-0F5B-4A9A-9D74-34437250045C"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|clientId|string|false|none|The Client ID for this API Application|
|refreshToken|string|false|none|The Refresh Token for this API Application|
|nonce|integer(int64)|false|none|A random non-repeating number used as a salt for the `clientSecret` below. The simplest nonce is a unix time.|
|grantType|string|false|none|Always `AccessToken`. (This will change to `refresh_token` in a future release.)|
|clientSecret|string|false|none|The SHA256 hash of the nonce above and the app’s Client Key. The Client Key will only be shown to you when you create the app, so don’t forget to save it somewhere safe. SECRET=( `/bin/echo -n $NONCE$CLIENT_KEY \| sha256sum` ).|

#### Enumerated Values

|Property|Value|
|---|---|
|grantType|AccessToken|

<h2 id="tocS_BatchItemDetails">BatchItemDetails</h2>
<!-- backwards compatibility -->
<a id="schemabatchitemdetails"></a>
<a id="schema_BatchItemDetails"></a>
<a id="tocSbatchitemdetails"></a>
<a id="tocsbatchitemdetails"></a>

```json
{
  "batchPublicUuid": "F2AF3F2B-4406-4199-B249-B354F2CC6019",
  "batchItemPublicUuid": "F2AF3F2B-4406-4199-B249-B354F2CC6019",
  "batchName": "Payroll 2022-11",
  "jobNumber": "2018-01-PR"
}
```

Details of the batch run if this transaction was part of a batch.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|batchPublicUuid|string|false|none|The UUID for this batch.|
|batchItemPublicUuid|string|false|none|The UUID for this item in the batch.|
|batchName|string|false|none|The optional name given to the batch at creation time.|
|jobNumber|string|false|none|The optional job number given to the batch to link it to your own system.|

<h2 id="tocS_BatchItemBankTransfer">BatchItemBankTransfer</h2>
<!-- backwards compatibility -->
<a id="schemabatchitembanktransfer"></a>
<a id="schema_BatchItemBankTransfer"></a>
<a id="tocSbatchitembanktransfer"></a>
<a id="tocsbatchitembanktransfer"></a>

```json
{
  "batchItemUuid": "F2AF3F2B-4406-4199-B249-B354F2CC6019",
  "status": "Submitted",
  "result": {
    "code": 500001,
    "message": "SUCCESS"
  },
  "dateCreated": "2021-04-04T10:48:53.540Z",
  "lastUpdated": "2021-04-04T10:48:53.540Z",
  "icanFrom": 2150,
  "amount": 10000,
  "myRef": "Testing a transfer via batch",
  "yourRef": "Testing a transfer via batch",
  "refId": 123782,
  "payeeType": "ACCOUNT_DETAILS",
  "payeeId": 1234567,
  "destIban": "IE63CPAYXXXXXXX792562",
  "destAccountHolderName": "John Doe",
  "payeeCheckStatus": "FULL_MATCH",
  "payeeCheckPartialMatchName": "John do"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|batchItemUuid|string|false|none|A UUID for this item.|
|status|string|false|none|none|
|result|object|false|none|The outcome of the attempted transaction.|
|dateCreated|string(date-time)|false|none|The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z|
|lastUpdated|string(date-time)|false|none|The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z|
|icanFrom|integer(int64)|false|none|The Fire account ID of the source account.|
|amount|integer(int64)|false|none|The amount of funds to send. In cent or pence|
|myRef|string|false|none|The reference on the transaction.|
|yourRef|string|false|none|The reference on the transaction.|
|refId|integer(int64)|false|none|The ID of the resulting payment in your account. Can be used to retrieve the transaction using the https://api.fire.com/business/v1/accounts/{accountId}/transactions/{refId} endpoint.|
|payeeType|string|false|none|The type of payee information|
|payeeId|integer(int64)|false|none|The ID for the named payee|
|destIban|string|false|none|The IBAN for the payee's account|
|destAccountHolderName|string|false|none|The payee's name|
|payeeCheckStatus|string|false|none|The status of the VoP check for this payee|
|payeeCheckPartialMatchName|string|false|none|The result of the VoP check for the payee. Displayed if the VoP result is PARTIAL_MATCH|

#### Enumerated Values

|Property|Value|
|---|---|
|status|Submitted|
|status|Removed|
|status|Suceeded|
|status|Failed|
|payeeType|ACCOUNT_DETAILS|
|payeeType|PAYEE_ID|
|payeeCheckStatus|FULL_MATCH|
|payeeCheckStatus|PARTIAL_MATCH|
|payeeCheckStatus|NO_MATCH|
|payeeCheckStatus|UNABLE_TO_MATCH|

<h2 id="tocS_Batch">Batch</h2>
<!-- backwards compatibility -->
<a id="schemabatch"></a>
<a id="schema_Batch"></a>
<a id="tocSbatch"></a>
<a id="tocsbatch"></a>

```json
{
  "batchUuid": "F2AF3F2B-4406-4199-B249-B354F2CC6019",
  "type": "INTERNAL_TRANSFER",
  "status": "COMPLETE",
  "sourceName": "Payment API",
  "batchName": "January 2018 Payroll",
  "jobNumber": "2018-01-PR",
  "callbackUrl": "https://my.webserver.com/cb/payroll",
  "currency": "EUR, GBP, USD",
  "numberOfItemsSubmitted": 1,
  "valueOfItemsSubmitted": 10000,
  "numberOfItemsFailed": 0,
  "valueOfItemsFailed": 0,
  "numberOfItemsSucceeded": 1,
  "valueOfItemsSucceeded": 10000,
  "lastUpdated": "2021-04-04T10:48:53.540Z",
  "dateCreated": "2021-04-04T10:48:53.540Z",
  "payeeChecks": {
    "countFullMatch": 1,
    "countPartialMatch": 1,
    "countNoMatch": 1,
    "countUnableToMatch": 1,
    "countPending": 1
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|batchUuid|string|false|none|A UUID for this item.|
|type|string|false|none|The type of the batch - can be one of the listed enums|
|status|string|false|none|status of the batch object|
|sourceName|string|false|none|A string describing where the batch originated - for instance the name of the API token that was used, or showing that the batch was automatically created by fire.com (in the case of a new payee batch).|
|batchName|string|false|none|An optional name you give to the batch at creation time|
|jobNumber|string|false|none|An optional job number you can give to the batch to help link it to your own system.|
|callbackUrl|string|false|none|An optional POST URL that all events for this batch will be sent to.|
|currency|string|false|none|All payments in the batch must be the same currency.|
|numberOfItemsSubmitted|integer(int64)|false|none|A count of the number of items in the batch|
|valueOfItemsSubmitted|integer(int64)|false|none|A sum of the value of items in the batch. Specified in pence or cent.|
|numberOfItemsFailed|integer(int64)|false|none|Once processed, a count of the number of items that didn’t process successfully.|
|valueOfItemsFailed|integer(int64)|false|none|Once processed, a sum of the value of items that didn’t process successfully. Specified in pence or cent.|
|numberOfItemsSucceeded|integer(int64)|false|none|Once processed, a count of the number of items that processed successfully.|
|valueOfItemsSucceeded|integer(int64)|false|none|Once processed, a sum of the value of items that processed successfully. Specified in pence or cent.|
|lastUpdated|string(date-time)|false|none|The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z|
|dateCreated|string(date-time)|false|none|The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z|
|payeeChecks|[PayeeCheck](#schemapayeecheck)|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|INTERNAL_TRANSFER|
|type|BANK_TRANSFER|
|type|INTERNATIONAL_TRANSFER|
|type|NEW_PAYEE|
|status|PENDING_APPROVAL|
|status|REJECTED|
|status|COMPLETE|
|status|OPEN|
|status|CANCELLED|
|status|PENDING_PARENT_BATCH_APPROVAL|
|status|READY_FOR_PROCESSING|
|status|PROCESSING|

<h2 id="tocS_NewCardResponse">NewCardResponse</h2>
<!-- backwards compatibility -->
<a id="schemanewcardresponse"></a>
<a id="schema_NewCardResponse"></a>
<a id="tocSnewcardresponse"></a>
<a id="tocsnewcardresponse"></a>

```json
{
  "cardId": 51,
  "maskedPan": "537455******1111",
  "expiryDate": "2019-01-31T00:00:00.000Z",
  "status": "CREATED_ACTIVE"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|cardId|integer(int64)|false|none|none|
|maskedPan|string|false|none|none|
|expiryDate|string(date-time)|false|none|none|
|status|string|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|status|CREATED_ACTIVE|
|status|CREATED_INACTIVE|

<h2 id="tocS_NewCard">NewCard</h2>
<!-- backwards compatibility -->
<a id="schemanewcard"></a>
<a id="schema_NewCard"></a>
<a id="tocSnewcard"></a>
<a id="tocsnewcard"></a>

```json
{
  "userId": 3245,
  "cardPin": 5345,
  "eurIcan": 2150,
  "gbpIcan": 2152,
  "addressType": "BUSINESS",
  "acceptFeesAndCharges": true
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|userId|integer(int64)|false|none|none|
|cardPin|string|false|none|none|
|eurIcan|integer(int64)|false|none|none|
|gbpIcan|integer(int64)|false|none|none|
|addressType|string|false|none|none|
|acceptFeesAndCharges|boolean|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|addressType|HOME|
|addressType|BUSINESS|

<h2 id="tocS_Card">Card</h2>
<!-- backwards compatibility -->
<a id="schemacard"></a>
<a id="schema_Card"></a>
<a id="tocScard"></a>
<a id="tocscard"></a>

```json
{
  "blocked": false,
  "cardId": 51,
  "dateCreated": "2017-01-19T16:38:15.803Z",
  "emailAddress": "user@example.com",
  "expiryDate": "2019-01-31T00:00:00.000Z",
  "firstName": "John",
  "lastName": "Doe",
  "eurIcan": 2150,
  "gbpIcan": 2152,
  "maskedPan": "537455******1111",
  "provider": "MASTERCARD",
  "status": "LIVE",
  "statusReason": "LOST_CARD",
  "userId": 3138
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|blocked|boolean|false|none|Whether the card is blocked or not|
|cardId|integer(int64)|false|none|card id assigned by fire.com|
|dateCreated|string(date-time)|false|none|The date-time the card was created|
|emailAddress|string|false|none|card user email address|
|expiryDate|string(date-time)|false|none|card expiry date|
|firstName|string|false|none|card user first name|
|lastName|string|false|none|card user last name|
|eurIcan|integer(int64)|false|none|identifier for the eur fire.com account (assigned by fire.com)|
|gbpIcan|integer(int64)|false|none|identifier for the gbp fire.com account (assigned by fire.com)|
|maskedPan|string|false|none|card number (masked)|
|provider|string|false|none|card provider|
|status|string|false|none|card status|
|statusReason|string|false|none|reason for card status|
|userId|integer(int64)|false|none|card user id assigned by fire.com|

#### Enumerated Values

|Property|Value|
|---|---|
|provider|MASTERCARD|
|status|LIVE|
|status|CREATED_ACTIVE|
|status|CREATED_INACTIVE|
|status|DEACTIVATED|
|statusReason|LOST_CARD|
|statusReason|STOLEN_CARD|
|statusReason|CARD_DESTROYED|

<h2 id="tocS_Country">Country</h2>
<!-- backwards compatibility -->
<a id="schemacountry"></a>
<a id="schema_Country"></a>
<a id="tocScountry"></a>
<a id="tocscountry"></a>

```json
{
  "code": "GB",
  "description": "United Kingdom"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|false|none|The 2-letter code for the country - e.g. `IE`, `GP`...|
|description|string|false|none|The name of the country|

<h2 id="tocS_Currency">Currency</h2>
<!-- backwards compatibility -->
<a id="schemacurrency"></a>
<a id="schema_Currency"></a>
<a id="tocScurrency"></a>
<a id="tocscurrency"></a>

```json
{
  "code": "EUR",
  "description": "Euro"
}
```

The currency.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|false|none|The three letter code for the currency.|
|description|string|false|none|The name of the currency|

<h2 id="tocS_DirectDebitDetails">DirectDebitDetails</h2>
<!-- backwards compatibility -->
<a id="schemadirectdebitdetails"></a>
<a id="schema_DirectDebitDetails"></a>
<a id="tocSdirectdebitdetails"></a>
<a id="tocsdirectdebitdetails"></a>

```json
{
  "directDebitUuid": "42de0705-e3f1-44fa-8c41-79973eb80eb2",
  "mandateUUid": "f171b143-e3eb-47de-85a6-1c1f1108c701",
  "originatorReference": "VODA-123456",
  "originatorName": "Vodafone PLC",
  "originatorAlias": "Three",
  "directDebitReference": "VODA-ABC453-1",
  "originatorLogoUrlSmall": "https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png",
  "originatorLogoUrlLarge": "https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png",
  "mandateReference": "CRZ-102190123",
  "mandateUuid": "28d627c3-1889-44c8-ae59-6f6b20239260"
}
```

Details of the direct debit (if applicable)

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|directDebitUuid|string|false|none|The UUID for the direct debit payment|
|mandateUUid|string|false|none|The UUID for the mandate|
|originatorReference|string|false|none|Set by party who sets up the direct debit.|
|originatorName|string|false|none|The creator of the party who sets up the direct debit.|
|originatorAlias|string|false|none|The Alias of the party who sets up the direct debit.|
|directDebitReference|string|false|none|The direct debit reference.|
|originatorLogoUrlSmall|string|false|none|URL pointing to a small version of the Originator Logo (if available)|
|originatorLogoUrlLarge|string|false|none|URL pointing to a large version of the Originator Logo (if available)|
|mandateReference|string|false|none|the reference of the mandate|
|mandateUuid|string|false|none|The UUID for the mandate|

<h2 id="tocS_DirectDebit">DirectDebit</h2>
<!-- backwards compatibility -->
<a id="schemadirectdebit"></a>
<a id="schema_DirectDebit"></a>
<a id="tocSdirectdebit"></a>
<a id="tocsdirectdebit"></a>

```json
{
  "directDebitUuid": "42de0705-e3f1-44fa-8c41-79973eb80eb2",
  "currency": {
    "code": "EUR",
    "description": "Euro"
  },
  "status": "RECEIVED",
  "type": "FIRST_COLLECTION",
  "mandateUUid": "f171b143-e3eb-47de-85a6-1c1f1108c701",
  "originatorReference": "VODA-123456",
  "originatorName": "Vodafone PLC",
  "originatorAlias": "Three",
  "directDebitReference": "VODA-ABC453-1",
  "targetIcan": 42,
  "targetPayeeId": 12,
  "isDDIC": false,
  "amount": 100,
  "schemeRejectReason": "eg. Instruction cancelled by payer",
  "schemeRejectReasonCode": "for BACS (ARUDD) 0|1|2|3|5|6|7|8|9|A|B",
  "lastUpdated": "2016-12-15T22:56:05.937Z",
  "dateCreated": "2016-12-15T22:56:05.937Z"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|directDebitUuid|string|false|none|The UUID for the direct debit payment|
|currency|[Currency](#schemacurrency)|false|none|The currency.|
|status|string|false|none|The statuses of the direct debit payments associated with the mandate.<br>* 'RECEIVED' - Direct Debit has been received<br>* 'REJECT_REQUESTED' - The direct debit has a rejected request associated with it<br>* 'REJECT_READY_FOR_PROCESSING' <br>* 'REJECT_RECORD_IN_PROGRESS'<br>* 'REJECT_RECORDED'<br>* 'REJECT_FILE_CREATED'<br>* 'REJECT_FILE_SENT'<br>* 'COLLECTED' - Direct debit collected<br>* 'REFUND_REQUESTED' - Refund requested on direct debit<br>* 'REFUND_RECORD_IN_PROGRESS' - Refund in progress on direct debit<br>* 'REFUND_RECORDED'<br>* 'REFUND_FILE_CREATED'<br>* 'REFUND_FILE_SENT' <br>|
|type|string|false|none|The type of the direct debit.|
|mandateUUid|string|false|none|The UUID for the mandate|
|originatorReference|string|false|none|Set by party who sets up the direct debit.|
|originatorName|string|false|none|The creator of the party who sets up the direct debit.|
|originatorAlias|string|false|none|The Alias of the party who sets up the direct debit.|
|directDebitReference|string|false|none|The direct debit reference.|
|targetIcan|integer(int64)|false|none|The ican of your fire account that the money was taken from|
|targetPayeeId|integer(int64)|false|none|The payee that was created when the DD was processed|
|isDDIC|boolean|false|none|DDIC is a Direct Debit Indemnity Claim (i.e.a refund). If if the DD is requested to be refunded it is marked isDDIC true.|
|amount|integer(int64)|false|none|Value of the payment|
|schemeRejectReason|string|false|none|Reason why rejected|
|schemeRejectReasonCode|string|false|none|The reject code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.|
|lastUpdated|string(date-time)|false|none|Date the direct debit was last updated. Milliseconds since the epoch (1970).|
|dateCreated|string(date-time)|false|none|Date the direct debit was created. Milliseconds since the epoch (1970).|

#### Enumerated Values

|Property|Value|
|---|---|
|status|RECEIVED|
|status|REJECT_REQUESTED|
|status|REJECT_READY_FOR_PROCESSING|
|status|REJECT_RECORD_IN_PROGRESS|
|status|REJECT_RECORDED|
|status|REJECT_FILE_CREATED|
|status|REJECT_FILE_SENT|
|status|COLLECTED|
|status|REFUND_REQUESTED|
|status|REFUND_RECORD_IN_PROGRESS|
|status|REFUND_RECORDED|
|status|REFUND_FILE_CREATED|
|status|REFUND_FILE_SENT|
|type|FIRST_COLLECTION|
|type|ONGOING_COLLECTION|
|type|REPRESENTED_COLLECTION|
|type|FINAL_COLLECTION|
|schemeRejectReasonCode|0|
|schemeRejectReasonCode|1|
|schemeRejectReasonCode|2|
|schemeRejectReasonCode|3|
|schemeRejectReasonCode|4|
|schemeRejectReasonCode|5|
|schemeRejectReasonCode|6|
|schemeRejectReasonCode|7|
|schemeRejectReasonCode|8|
|schemeRejectReasonCode|9|
|schemeRejectReasonCode|A|
|schemeRejectReasonCode|B|

<h2 id="tocS_DirectDebitByMandateUUID">DirectDebitByMandateUUID</h2>
<!-- backwards compatibility -->
<a id="schemadirectdebitbymandateuuid"></a>
<a id="schema_DirectDebitByMandateUUID"></a>
<a id="tocSdirectdebitbymandateuuid"></a>
<a id="tocsdirectdebitbymandateuuid"></a>

```json
{
  "mandateUuid": "28d627c3-1889-44c8-ae59-6f6b20239260",
  "currency": {
    "code": "EUR",
    "description": "Euro"
  },
  "status": "RECEIVED",
  "originatorReference": "VODA-123456",
  "originatorName": "Vodafone PLC",
  "originatorAlias": "Vodafone PLC Alias",
  "originatorLogoUrlSmall": "originatorLogoSmall",
  "originatorLogoUrlLarge": "originatorLogoLarge",
  "mandateReference": "CRZ-102190123",
  "alias": "Vodaphone",
  "targetIcan": 1,
  "numberOfDirectDebitCollected": 2,
  "valueOfDirectDebitCollected": 2,
  "latestDirectDebitAmount": 2,
  "latestDirectDebitDate": "2016-12-15T22:56:05.937Z",
  "fireRejectionReason": "ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS",
  "schemeRejectReason": "eg. Instruction cancelled by payer",
  "schemeRejectReasonCode": "for BACS (ARUDD) 0|1|2|3|5|6|B|C|F|G|H|O|K",
  "fireCancelReason": "REFRER_TO_CUSTOMER",
  "schemeCancelReason": "e.g. Instruction cancelled by payer",
  "schemeCancelReasonCode": "For BACS (ADDACS) - 0|1|2|3|B|C|D|E|R",
  "lastUpdated": "2016-12-15T22:56:05.937Z",
  "dateCreated": "2016-12-15T22:56:05.937Z",
  "dateRejected": "2016-12-15T22:56:05.937Z",
  "dateCompleted": "2016-12-15T22:56:05.937Z",
  "dateCancelled": "2016-12-15T22:56:05.937Z"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|mandateUuid|string|false|none|The UUID for the mandate|
|currency|[Currency](#schemacurrency)|false|none|The currency.|
|status|string|false|none|The statuses of the direct debit payments associated with the mandate.<br>* 'RECEIVED'<br>* 'REJECT_REQUESTED'<br>* 'REJECT_READY_FOR_PROCESSING'<br>* 'REJECT_RECORD_IN_PROGRESS'<br>* 'REJECT_RECORDED'<br>* 'REJECT_FILE_CREATED'<br>* 'REJECT_FILE_SENT'<br>* 'COLLECTED'<br>* 'REFUND_REQUESTED'<br>* 'REFUND_RECORD_IN_PROGRESS'<br>* 'REFUND_RECORDED'<br>* 'REFUND_RECORD_IN_PROGRESS'<br>* 'REFUND_RECORDED'<br>* 'REFUND_FILE_CREATED'<br>* 'REFUND_FILE_SENT'<br>|
|originatorReference|string|false|none|Set by party who sets up the direct debit.|
|originatorName|string|false|none|The creator of the party who sets up the direct debit.|
|originatorAlias|string|false|none|The alias of the party who sets up the direct debit.|
|originatorLogoUrlSmall|string|false|none|Logo url from party who sets up the direct debit.|
|originatorLogoUrlLarge|string|false|none|Logo url from party who sets up the direct debit.|
|mandateReference|string|false|none|the reference of the mandate|
|alias|string|false|none|The name of the alias|
|targetIcan|integer(int64)|false|none|Identifier for the fire.com account (assigned by fire.com)|
|numberOfDirectDebitCollected|integer(int64)|false|none|The number of direct debits collected|
|valueOfDirectDebitCollected|integer(int64)|false|none|The value of direct debits collected|
|latestDirectDebitAmount|integer(int64)|false|none|The value of largest direct debit collected|
|latestDirectDebitDate|string(date-time)|false|none|The date of latest direct debit collected|
|fireRejectionReason|string|false|none|Rejection reason if transaction is rejected|
|schemeRejectReason|string|false|none|Reason why rejected|
|schemeRejectReasonCode|string|false|none|The reject code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.|
|fireCancelReason|string|false|none|Reason why canceled|
|schemeCancelReason|string|false|none|Reason for cancelation|
|schemeCancelReasonCode|string|false|none|The cancelation code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.|
|lastUpdated|string(date-time)|false|none|Date the direct debit was last updated. Milliseconds since the epoch (1970).|
|dateCreated|string(date-time)|false|none|Date the direct debit was created. Milliseconds since the epoch (1970).|
|dateRejected|string(date-time)|false|none|Date the direct debit was rejected. Milliseconds since the epoch (1970).|
|dateCompleted|string(date-time)|false|none|Date the direct debit was completed. Milliseconds since the epoch (1970).|
|dateCancelled|string(date-time)|false|none|Date the direct debit was canceled. Milliseconds since the epoch (1970).|

#### Enumerated Values

|Property|Value|
|---|---|
|status|RECEIVED|
|status|REJECT_REQUESTED|
|status|REJECT_READY_FOR_PROCESSING|
|status|REJECT_RECORD_IN_PROGRESS|
|status|REJECT_RECORDED|
|status|REJECT_FILE_CREATED|
|status|REJECT_FILE_SENT|
|status|COLLECTED|
|status|REFUND_REQUESTED|
|status|REFUND_RECORD_IN_PROGRESS|
|status|REFUND_RECORDED|
|status|REFUND_FILE_CREATED|
|status|REFUND_FILE_SENT|
|fireRejectionReason|ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS|
|fireRejectionReason|DDIC|
|fireRejectionReason|ACCOUNT_NOT_FOUND|
|fireRejectionReason|ACCOUNT_NOT_LIVE|
|fireRejectionReason|CUSTOMER_NOT_FOUND|
|fireRejectionReason|BUSINESS_NOT_LIVE|
|fireRejectionReason|BUSINESS_NOT_FULL|
|fireRejectionReason|PERSONAL_USER_NOT_LIVE|
|fireRejectionReason|PERSONAL_USER_NOT_FULL|
|fireRejectionReason|MANDATE_ALREADY_EXISTS|
|fireRejectionReason|MANDATE_WITH_DIFERENT_ACCOUNT|
|fireRejectionReason|NULL_MANDATE_REFERENCE|
|fireRejectionReason|INVALID_ACCOUNT_CURRENCY|
|fireRejectionReason|INVALID_MANDATE_REFERENCE|
|fireRejectionReason|REQUESTED_BY_CUSTOMER_VIA_SUPPORT|
|fireRejectionReason|CUSTOMER_ACCOUNT_CLOSED|
|fireRejectionReason|CUSTOMER_DECEASED|
|fireRejectionReason|ACCOUNT_TRANSFERRED|
|fireRejectionReason|MANDATE_NOT_FOUND|
|fireRejectionReason|ACCOUNT_TRANSFERRED_TO_DIFFERENT_ACCOUNT|
|fireRejectionReason|INVALID_ACCOUNT_TYPE|
|fireRejectionReason|MANDATE_EXPIRED|
|fireRejectionReason|MANDATE_CANCELLED|
|fireRejectionReason|REQUESTED_BY_CUSTOMER|
|schemeRejectReasonCode|0|
|schemeRejectReasonCode|1|
|schemeRejectReasonCode|2|
|schemeRejectReasonCode|3|
|schemeRejectReasonCode|4|
|schemeRejectReasonCode|5|
|schemeRejectReasonCode|6|
|schemeRejectReasonCode|B|
|schemeRejectReasonCode|C|
|schemeRejectReasonCode|F|
|schemeRejectReasonCode|G|
|schemeRejectReasonCode|H|
|schemeRejectReasonCode|O|
|schemeRejectReasonCode|K|
|fireCancelReason|REFRER_TO_CUSTOMER|
|fireCancelReason|REQUESTED_BY_CUSTOMER_VIA_SUPPORT|
|fireCancelReason|CUSTOMER_DECEASED|
|fireCancelReason|CUSTOMER_ACCOUNT_CLOSED|
|fireCancelReason|ADVANCE_NOTICE_DISPUTED_VIA_SUPPORT|
|fireCancelReason|ACCOUNT_TRANSFERRED|
|fireCancelReason|ACCOUNT_TRANSFERRED_TO_DIFFERENT_ACCOUNT|
|fireCancelReason|MANDATE_AMENDED|
|fireCancelReason|MANDATE_REINSTATED|
|fireCancelReason|REQUESTED_BY_CUSTOMER|

<h2 id="tocS_FxTrade">FxTrade</h2>
<!-- backwards compatibility -->
<a id="schemafxtrade"></a>
<a id="schema_FxTrade"></a>
<a id="tocSfxtrade"></a>
<a id="tocsfxtrade"></a>

```json
{
  "buyCurrency": "GBP",
  "sellCurrency": "EUR",
  "fixedSide": "SELL",
  "buyAmount": 359,
  "sellAmount": 500,
  "rate4d": 7180,
  "provider": "TCC"
}
```

Details of the FX trade (if applicable)

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|buyCurrency|string|false|none|currency which is being bought|
|sellCurrency|string|false|none|currency which is being sold|
|fixedSide|string|false|none|type of trade - BUY or SELL|
|buyAmount|integer(int64)|false|none|amount of buyCurrency being bought|
|sellAmount|integer(int64)|false|none|amount of sellCurrency being sold|
|rate4d|integer(int64)|false|none|exchange rate|
|provider|string|false|none|The FX provider used to make the trade.|

<h2 id="tocS_InternalTransferBatchItem">InternalTransferBatchItem</h2>
<!-- backwards compatibility -->
<a id="schemainternaltransferbatchitem"></a>
<a id="schema_InternalTransferBatchItem"></a>
<a id="tocSinternaltransferbatchitem"></a>
<a id="tocsinternaltransferbatchitem"></a>

```json
{
  "icanFrom": 2001,
  "icanTo": 3221,
  "amount": 10000,
  "ref": "Moving funds to Operating Account"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|icanFrom|integer(int64)|false|none|The account ID for the fire.com account the funds are taken from|
|icanTo|integer(int64)|false|none|The account ID for the fire.com account the funds are directed to|
|amount|integer(int64)|false|none|The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).|
|ref|string|false|none|The reference on the transaction|

<h2 id="tocS_InternationalTransferBatchItem">InternationalTransferBatchItem</h2>
<!-- backwards compatibility -->
<a id="schemainternationaltransferbatchitem"></a>
<a id="schema_InternationalTransferBatchItem"></a>
<a id="tocSinternationaltransferbatchitem"></a>
<a id="tocsinternationaltransferbatchitem"></a>

```json
{
  "icanFrom": 2001,
  "payeeId": 15002,
  "amount": 500,
  "myRef": "Payment to John Smith for Consultancy in device.",
  "yourRef": "ACME LTD - INV 23434",
  "paymentReason": "Invoice Payment, Salary/Dividend Payment"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|icanFrom|integer(int64)|false|none|The Fire account ID for the fire.com account the funds are taken from.|
|payeeId|integer(int64)|false|none|The ID of the existing payee|
|amount|integer(int64)|false|none|The value of the payment in the beneficiary currency. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).|
|myRef|string|false|none|The reference on the transaction for your records - not shown to the beneficiary.|
|yourRef|string|false|none|The reference on the transaction - displayed on the beneficiary bank statement.|
|paymentReason|string|false|none|The reason for the payment, used for transaction monitoring purposes. Must be one of Invoice Payment\|Salary/Dividend Payment\|Expenses\|Savings\|Other|

<h2 id="tocS_Mandate">Mandate</h2>
<!-- backwards compatibility -->
<a id="schemamandate"></a>
<a id="schema_Mandate"></a>
<a id="tocSmandate"></a>
<a id="tocsmandate"></a>

```json
{
  "mandateUuid": "28d627c3-1889-44c8-ae59-6f6b20239260",
  "currency": {
    "code": "EUR",
    "description": "Euro"
  },
  "status": "RECIEVED",
  "originatorReference": "VODA-123456",
  "originatorName": "Vodafone PLC",
  "originatorAlias": "Vodaphone PLC",
  "originatorLogoUrlSmall": "originatorLogoSmall",
  "originatorLogoUrlLarge": "originatorLogoLarge",
  "mandateReference": "CRZ-102190123",
  "alias": "Vodaphone",
  "targetIcan": 1,
  "numberOfDirectDebitCollected": 2,
  "valueOfDirectDebitCollected": 2,
  "latestDirectDebitAmount": 2,
  "latestDirectDebitDate": "2016-12-15T22:56:05.937Z",
  "fireRejectionReason": "ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS",
  "schemeCancelReason": "e.g. Instruction cancelled by payer",
  "schemeCancelReasonCode": "For BACS (ADDACS) - 0|1|2|3|B|C|D|E|R",
  "lastUpdated": "2016-12-15T22:56:05.937Z",
  "dateCreated": "2016-12-15T22:56:05.937Z",
  "dateCompleted": "2016-12-15T22:56:05.937Z",
  "dateCancelled": "2016-12-15T22:56:05.937Z"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|mandateUuid|string|false|none|The UUID for the mandate|
|currency|[Currency](#schemacurrency)|false|none|The currency.|
|status|string|false|none|The status of the mandate.<br>* 'CREATED'<br>* 'LIVE'<br>* 'REJECT_REQUESTED'<br>* 'REJECT_RECORD_IN_PROGRESS'<br>* 'REJECT_RECORDED'<br>* 'REJECT_FILE_CREATED'<br>* 'REJECT_FILE_SENT'<br>* 'CANCEL_REQUESTED'<br>* 'CANCEL_RECORD_IN_PROGRESS'<br>* 'CANCEL_RECORDED'<br>* 'CANCEL_FILE_CREATED'<br>* 'CANCEL_FILE_SENT'<br>* 'COMPLETE'<br>* 'DORMANT'<br>|
|originatorReference|string|false|none|Set by party who sets up the direct debit.|
|originatorName|string|false|none|The creator of the party who sets up the direct debit.|
|originatorAlias|string|false|none|The name of the alias|
|originatorLogoUrlSmall|string|false|none|Logo url from party who sets up the direct debit.|
|originatorLogoUrlLarge|string|false|none|Logo url from party who sets up the direct debit.|
|mandateReference|string|false|none|the reference of the mandate|
|alias|string|false|none|The name of the alias|
|targetIcan|integer(int64)|false|none|Identifier for the fire.com account (assigned by fire.com)|
|numberOfDirectDebitCollected|integer(int64)|false|none|The number of direct debits collected|
|valueOfDirectDebitCollected|integer(int64)|false|none|The value of direct debits collected|
|latestDirectDebitAmount|integer(int64)|false|none|The value of largest direct debit collected|
|latestDirectDebitDate|string(date-time)|false|none|The date of latest direct debit collected|
|fireRejectionReason|string|false|none|Rejection reason if transaction is rejected|
|schemeCancelReason|string|false|none|Reason for cancelation|
|schemeCancelReasonCode|string|false|none|The cancelation code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.|
|lastUpdated|string(date-time)|false|none|Date the direct debit was last updated. Milliseconds since the epoch (1970).|
|dateCreated|string(date-time)|false|none|Date the direct debit was created. Milliseconds since the epoch (1970).|
|dateCompleted|string(date-time)|false|none|Date the direct debit was completed. Milliseconds since the epoch (1970).|
|dateCancelled|string(date-time)|false|none|Date the direct debit was canceled. Milliseconds since the epoch (1970).|

#### Enumerated Values

|Property|Value|
|---|---|
|status|CREATED|
|status|LIVE|
|status|REJECT_REQUESTED|
|status|REJECT_RECORD_IN_PROGRESS|
|status|REJECT_RECORDED|
|status|REJECT_FILE_CREATED|
|status|REJECT_FILE_SENT|
|status|CANCEL_REQUESTED|
|status|CANCEL_RECORD_IN_PROGRESS|
|status|CANCEL_RECORDED|
|status|CANCEL_FILE_CREATED|
|status|CANCEL_FILE_SENT|
|status|COMPLETE|
|status|DORMANT|
|fireRejectionReason|ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS|
|fireRejectionReason|DDIC|
|fireRejectionReason|ACCOUNT_NOT_FOUND|
|fireRejectionReason|ACCOUNT_NOT_LIVE|
|fireRejectionReason|CUSTOMER_NOT_FOUND|
|fireRejectionReason|BUSINESS_NOT_LIVE|
|fireRejectionReason|BUSINESS_NOT_FULL|
|fireRejectionReason|PERSONAL_USER_NOT_LIVE|
|fireRejectionReason|PERSONAL_USER_NOT_FULL|
|fireRejectionReason|MANDATE_ALREADY_EXISTS|
|fireRejectionReason|MANDATE_WITH_DIFERENT_ACCOUNT|
|fireRejectionReason|NULL_MANDATE_REFERENCE|
|fireRejectionReason|INVALID_ACCOUNT_CURRENCY|
|fireRejectionReason|INVALID_MANDATE_REFERENCE|
|fireRejectionReason|REQUESTED_BY_CUSTOMER_VIA_SUPPORT|
|fireRejectionReason|CUSTOMER_ACCOUNT_CLOSED|
|fireRejectionReason|CUSTOMER_DECEASED|
|fireRejectionReason|ACCOUNT_TRANSFERRED|
|fireRejectionReason|MANDATE_NOT_FOUND|
|fireRejectionReason|ACCOUNT_TRANSFERRED_TO_DIFFERENT_ACCOUNT|
|fireRejectionReason|INVALID_ACCOUNT_TYPE|
|fireRejectionReason|MANDATE_EXPIRED|
|fireRejectionReason|MANDATE_CANCELLED|
|fireRejectionReason|REQUESTED_BY_CUSTOMER|

<h2 id="tocS_MobileApplication">MobileApplication</h2>
<!-- backwards compatibility -->
<a id="schemamobileapplication"></a>
<a id="schema_MobileApplication"></a>
<a id="tocSmobileapplication"></a>
<a id="tocsmobileapplication"></a>

```json
{
  "businessUserId": "14059",
  "mobileApplicationId": "18967",
  "clientID": "EBB10F29-A653-4DBA-9C8C-BA79F72F78B0",
  "status": "LIVE",
  "deviceName": "iPhone",
  "OS": "Android",
  "deviceOSVersion": "14.4"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|businessUserId|integer(int64)|false|none|Business user ID|
|mobileApplicationId|integer(int64)|false|none|Mobile application id for user.|
|clientID|string|false|none|Client ID of user.|
|status|string|false|none|Status of user|
|deviceName|string|false|none|type of device.|
|OS|string|false|none|Operating system of device.|
|deviceOSVersion|string|false|none|OS version for device.|

#### Enumerated Values

|Property|Value|
|---|---|
|status|LIVE|
|status|CLOSED|
|status|LOCKED|
|status|SMS_SENT|
|deviceName|iPhone|
|deviceName|Android|
|deviceName|Other|
|OS|Android|
|OS|IOS|
|OS|OTHER|

<h2 id="tocS_NewApiApplication">NewApiApplication</h2>
<!-- backwards compatibility -->
<a id="schemanewapiapplication"></a>
<a id="schema_NewApiApplication"></a>
<a id="tocSnewapiapplication"></a>
<a id="tocsnewapiapplication"></a>

```json
{
  "applicationName": "Batch Processing API",
  "numberOfPaymentApprovalsRequired": 1,
  "numberOfPayeeApprovalsRequired": 1,
  "isPayeeCheckEnabled": true,
  "permissions": [
    "PERM_BUSINESS_POST_PAYMENT_REQUEST",
    "PERM_BUSINESS_GET_ASPSPS"
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|applicationName|string|false|none|A name for the API Application to help you identify it|
|numberOfPaymentApprovalsRequired|integer|false|none|Number of approvals required to process a payment in a batch|
|numberOfPayeeApprovalsRequired|integer|false|none|Number of approvals required to create a payee in a batch|
|isPayeeCheckEnabled|boolean|false|none|This is whether or not Verfication of Payee checks are required for SEPA payments before a batch can be submitted.|
|permissions|[string]|false|none|The list of permissions required|

<h2 id="tocS_NewBatchResponse">NewBatchResponse</h2>
<!-- backwards compatibility -->
<a id="schemanewbatchresponse"></a>
<a id="schema_NewBatchResponse"></a>
<a id="tocSnewbatchresponse"></a>
<a id="tocsnewbatchresponse"></a>

```json
{
  "batchUuid": "F2AF3F2B-4406-4199-B249-B354F2CC6019"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|batchUuid|string|false|none|A UUID for this item.|

<h2 id="tocS_NewBatch">NewBatch</h2>
<!-- backwards compatibility -->
<a id="schemanewbatch"></a>
<a id="schema_NewBatch"></a>
<a id="tocSnewbatch"></a>
<a id="tocsnewbatch"></a>

```json
{
  "type": "BANK_TRANSFER",
  "currency": "EUR",
  "batchName": "January 2018 Payroll",
  "jobNumber": "2022-01-PR",
  "callbackUrl": "https://my.webserver.com/cb/payroll",
  "isInstant": true
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|false|none|The type of the batch - can be one of the listed 3|
|currency|string|false|none|3 digit ISO code for the currency you wish to send - GBP, EUR, USD, CAD, etc...|
|batchName|string|false|none|An optional name you give to the batch at creation time.|
|jobNumber|string|false|none|An optional job number you can give to the batch to help link it to your own system.|
|callbackUrl|string|false|none|An optional POST URL that all events for this batch will be sent to.|
|isInstant|boolean|false|none|An optional field that allows you to choose if you want the batch items containined in the batch to be sent as SEPA INST payments. This is only available for EUR bank transfer batches.|

#### Enumerated Values

|Property|Value|
|---|---|
|type|BANK_TRANSFER|
|type|INTERNAL_TRANSFER|
|type|INTERNATIONAL_TRANSFER|

<h2 id="tocS_NewPaymentRequest">NewPaymentRequest</h2>
<!-- backwards compatibility -->
<a id="schemanewpaymentrequest"></a>
<a id="schema_NewPaymentRequest"></a>
<a id="tocSnewpaymentrequest"></a>
<a id="tocsnewpaymentrequest"></a>

```json
{
  "currency": "EUR",
  "type": "OTHER",
  "icanTo": 42,
  "amount": 1000,
  "myRef": "Fees",
  "description": "Gym Fees Oct 2020",
  "maxNumberPayments": 1,
  "expiry": "2020-10-22T07:48:56.460Z",
  "returnUrl": "https://example.com/callback",
  "orderDetails": {
    "merchantNumber": "1234567",
    "orderId": "6c28a47d-4502-4111",
    "productId": "ZFDAA-1221",
    "customerNumber": "123645",
    "variableReference": "John Doe",
    "comment1": "Additional comments about the transaction",
    "comment2": "Additional comments about the transaction",
    "merchantCustomerIdentification": "CustNum-303863544",
    "deliveryAddressLine1": "12 The Street",
    "deliveryAddressLine2": "The Way",
    "deliveryCity": "London",
    "deliveryPostCode": "EC15155",
    "deliveryCountry": "GB"
  },
  "collectFields": "ADDRESS|REFERENCE|COMMENT1",
  "mandatoryFields": "ADDRESS|REFERENCE|COMMENT1",
  "additionalFields": "ORDER_ID|PRODUCT_ID|CUSTOMER_ID|CUSTOMER_NUMBER|COMMENT2"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|currency|string|true|none|Either `EUR` or `GBP`, and must correspond to the currency of the account the funds are being lodged into in the `icanTo`.|
|type|string|true|none|The type of Fire Open Payment that was created|
|icanTo|integer(int64)|true|none|The ican of the account to collect the funds into. Must be one of your fire.com Accounts.|
|amount|integer(int64)|false|none|The requested amount to pay. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).|
|myRef|string|true|none|An internal description of the request.|
|description|string|true|none|A public facing description of the request. This will be shown to the user when they tap or scan the request. Fire will truncate to 18 characters to ensure it is accepted by all banks. It is safest to use only numbers, letters, spaces and a fullstop (.) Special characters are not accepted by most banks and errors will only occur after the customer has approved the payment.|
|maxNumberPayments|integer|false|none|The max number of people who can pay this request. Must be set to 1 for the ECOMMERCE_GOODS and ECOMMERCE_SERVICES types.|
|expiry|string(date-time)|false|none|This is the expiry of the payment request. After this time, the payment cannot be paid.|
|returnUrl|string|false|none|The merchant return URL where the customer will be re-directed to with the result of the transaction. The returnUrl variable should handle two scenarios. If the user cancels the payment before reaching their banking app, URLs are identified with a /return?status=cancelled. If the user proceeds to their banking app, URLs are identified with /paymentUUID={paymentUUID}|
|orderDetails|[OrderDetails](#schemaorderdetails)|false|none|none|
|collectFields|string|false|none|For the hosted option, the payer will be asked to fill in these fields but they will not be mandatory. You can choose to collect any of the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.|
|mandatoryFields|string|false|none|For the hosted option, these fields will be mandatory for the payer to fill in on the hosted payment page. You can choose to collect any the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.|
|additionalFields|string|false|none|These fields will be displayed to the payer when using the hosted option. You can choose to display any of `ORDER_ID`, `PRODUCT_ID`, `CUSTOMER_ID`, `CUSTOMER_NUMBER` and `COMMENT2` to the payer.|

#### Enumerated Values

|Property|Value|
|---|---|
|currency|EUR|
|currency|GBP|
|type|OTHER|

<h2 id="tocS_OrderDetails">OrderDetails</h2>
<!-- backwards compatibility -->
<a id="schemaorderdetails"></a>
<a id="schema_OrderDetails"></a>
<a id="tocSorderdetails"></a>
<a id="tocsorderdetails"></a>

```json
{
  "merchantNumber": "1234567",
  "orderId": "6c28a47d-4502-4111",
  "productId": "ZFDAA-1221",
  "customerNumber": "123645",
  "variableReference": "John Doe",
  "comment1": "Additional comments about the transaction",
  "comment2": "Additional comments about the transaction",
  "merchantCustomerIdentification": "CustNum-303863544",
  "deliveryAddressLine1": "12 The Street",
  "deliveryAddressLine2": "The Way",
  "deliveryCity": "London",
  "deliveryPostCode": "EC15155",
  "deliveryCountry": "GB"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|merchantNumber|string|false|none|Your Merchant Number (if applicable).|
|orderId|string|false|none|Use this field to store the order id for the transaction. The Order Id cannot be set unless the `maxNumberPayments` is 1.|
|productId|string|false|none|Use this field to store a product id for the transaction (for example).|
|customerNumber|string|false|none|Use this field to store a customer number for the transaction (for example).|
|variableReference|string|false|none|Use this field to store any other reference for the transaction (for example, a phone number).|
|comment1|string|false|none|This is your own comment for the transaction.|
|comment2|string|false|none|This is your own comment for the transaction.|
|merchantCustomerIdentification|string|false|none|This is a reference you use to uniquely identify each of your customers.|
|deliveryAddressLine1|string|false|none|The first line of the delivery address.|
|deliveryAddressLine2|string|false|none|The second line of the delivery address.|
|deliveryCity|string|false|none|Delivery address city|
|deliveryPostCode|string|false|none|Delivery address post code|
|deliveryCountry|string|false|none|2-digit code for the country|

<h2 id="tocS_Payee">Payee</h2>
<!-- backwards compatibility -->
<a id="schemapayee"></a>
<a id="schema_Payee"></a>
<a id="tocSpayee"></a>
<a id="tocspayee"></a>

```json
{
  "id": 742,
  "currency": {
    "code": "EUR",
    "description": "Euro"
  },
  "status": "LIVE",
  "accountName": "Joe",
  "accountHolderName": "Joe Bloggs",
  "bic": "BOFIIE2DXXX",
  "iban": "IE86BOFI90535211111111",
  "nsc": "998822",
  "accountNumber": "12345678",
  "combinedAccountNumbers": "string",
  "createdBy": "CUSTOMER",
  "dateCreated": "2019-08-22T07:48:56.460Z",
  "sepaInstReachable": true
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer(int64)|false|none|Identifier for the fire.com payee bank account (assigned by fire.com).|
|currency|[Currency](#schemacurrency)|false|none|The currency.|
|status|string|false|none|The status of the payee. Only payees in LIVE status can be selected as a destination account for an outgoing payment.<br>  * 'CREATED' - The payee has been set-up via Bank Transfer Received, Direct Debit, or Open Banking. This payee must be converted to LIVE status to select as a destination account for an outgoing payment.<br>  * 'LIVE' - The payee can be selected as a destination account for an outgoing payment.<br>  * 'CLOSED'<br>  * 'ARCHIVED' - The payee has been deleted and must be added again to be selected as a destination account for an outgoing payment.<br>|
|accountName|string|false|none|The alias attributed to the payee, usually set by the user when creating the payee.|
|accountHolderName|string|false|none|The name on the payee bank account.|
|bic|string|false|none|The BIC of the account if currency is EUR.|
|iban|string|false|none|The IBAN of the account if currency is EUR.|
|nsc|string|false|none|The Sort Code of the account if currency is GBP.|
|accountNumber|string|false|none|The Account Number of the account if currency is GBP.|
|combinedAccountNumbers|string|false|none|BIC and IBAN for domestic payees. Account numbers for international payees|
|createdBy|string|false|none|The creation source of the payee.|
|dateCreated|string(date-time)|false|none|The date the payee was created. ISO Date Time.|
|sepaInstReachable|boolean|false|none|This is whether or not the euro payee's bank or payment service provider is reachable via SEPA instant payment.|

#### Enumerated Values

|Property|Value|
|---|---|
|status|CREATED|
|status|LIVE|
|status|CLOSED|
|status|ARCHIVED|
|createdBy|CUSTOMER|
|createdBy|LODGEMENT|
|createdBy|DIRECT_DEBIT|
|createdBy|OPEN_BANKING|
|createdBy|FIRE_OPEN_PAYMENT|
|createdBy|FIRE_DIRECT|
|createdBy|PAYMENT_ORIGINATING_OVERSEAS|

<h2 id="tocS_PaymentRequestPayment">PaymentRequestPayment</h2>
<!-- backwards compatibility -->
<a id="schemapaymentrequestpayment"></a>
<a id="schema_PaymentRequestPayment"></a>
<a id="tocSpaymentrequestpayment"></a>
<a id="tocspaymentrequestpayment"></a>

```json
{
  "type": "OTHER",
  "paymentRequestCode": "1234abcd",
  "transactionType": "REFUND_REQUEST",
  "endToEndId": "FIRE1234567890",
  "paymentUuid": "4ADFB67A-0F5B-4A9A-9D74-34437250045C",
  "relatedPaymentUuid": "4ADFB67A-0F5B-4A9A-9D74-34437250045C",
  "status": "AWAITING_AUTHORISATION",
  "reason": "Gym Closed for repairs.",
  "amountBeforeCharges": 1000,
  "feeAmount": 1000,
  "amountAfterCharges": 1000,
  "currency": {
    "code": "EUR",
    "description": "Euro"
  },
  "myRef": "Fees",
  "description": "Gym Fees Oct 2020",
  "returnUrl": "https://example.com/callback",
  "webhookUrl": "https://example.com/webhook",
  "relatedAccountTxnId": 41234,
  "relatedPayeeId": 41234,
  "dateFundsReceived": "2020-10-22T07:48:56.460Z",
  "dateCreated": "2020-10-22T07:48:56.460Z",
  "lastUpdated": "2019-08-22T07:48:56.460Z",
  "orderDetails": {
    "merchantNumber": "1234567",
    "orderId": "6c28a47d-4502-4111",
    "productId": "ZFDAA-1221",
    "customerNumber": "123645",
    "variableReference": "John Doe",
    "comment1": "Additional comments about the transaction",
    "comment2": "Additional comments about the transaction",
    "merchantCustomerIdentification": "CustNum-303863544",
    "deliveryAddressLine1": "12 The Street",
    "deliveryAddressLine2": "The Way",
    "deliveryCity": "London",
    "deliveryPostCode": "EC15155",
    "deliveryCountry": "GB"
  },
  "to": {
    "type": "FIRE_ACCOUNT",
    "account": {
      "type": "FIRE_ACCOUNT",
      "account": {
        "id": 42,
        "alias": "Main Account",
        "bic": "CPAYIE2D",
        "iban": "IE54CPAY99119911111111",
        "nsc": "232221",
        "accountNumber": "11111111"
      }
    }
  },
  "bank": {
    "aspspUuid": "4ADFB67A-0F5B-4A9A-9D74-34437250045C",
    "alias": "Demo Bank",
    "logoUrl": "https://assets.fire.com/pisp/demo.svg",
    "country": {
      "code": "GB",
      "description": "United Kingdom"
    },
    "currency": {
      "code": "EUR",
      "description": "Euro"
    },
    "dateCreated": "2019-08-22T07:48:56.460Z",
    "lastUpdated": "2019-08-22T07:48:56.460Z"
  },
  "domesticPaymentId": "sdp-1-66ebd30c-c0e1-4a54-9865-f2a7bfedabcf",
  "allowFopReceipt": true
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|false|none|The type of Fire Open Payment that was created|
|paymentRequestCode|string|false|none|The code that was returned when you created the payment request.|
|transactionType|string|false|none|The type of payment request payment|
|endToEndId|string|false|none|The unique Open Banking payment ID assigned to this payment.|
|paymentUuid|string|false|none|A unique id for the transaction.|
|relatedPaymentUuid|string|false|none|The original payment that this payment is linked to|
|status|string|false|none|The status of the transaction|
|reason|string|false|none|The reason for the refund.|
|amountBeforeCharges|integer(int64)|false|none|The requested amount (before Fire fees and taxes). Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).|
|feeAmount|integer(int64)|false|none|The fee for the payment|
|amountAfterCharges|integer(int64)|false|none|The amount after Fire fees and taxes. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).|
|currency|[Currency](#schemacurrency)|false|none|The currency.|
|myRef|string|false|none|An internal description of the request.|
|description|string|false|none|A public facing description of the request. This will be shown to the user when they tap or scan the request. Fire will truncate to 18 characters to ensure it is accepted by all banks. It is safest to use only numbers, letters, spaces and a fullstop (.) Special characters are not accepted by most banks and errors will only occur after the customer has approved the payment.|
|returnUrl|string|false|none|The merchant return URL where the customer will be re-directed to with the result of the transaction.|
|webhookUrl|string|false|none|A URL to be called in the background with the details of the payment after the payment is complete|
|relatedAccountTxnId|integer(int64)|false|none|The ID of the related transaction in your fire account.|
|relatedPayeeId|integer(int64)|false|none|The ID of the payee making the payment.|
|dateFundsReceived|string(date-time)|false|none|The date the funds were received into your fire account.|
|dateCreated|string(date-time)|false|none|This is the date the payment was initiated.|
|lastUpdated|string(date-time)|false|none|The date payment was last updated.|
|orderDetails|[OrderDetails](#schemaorderdetails)|false|none|none|
|to|[To](#schemato)|false|none|none|
|bank|[Aspsp](#schemaaspsp)|false|none|none|
|domesticPaymentId|string|false|none|The ID assigned by the ASPSP to this payment.|
|allowFopReceipt|boolean|false|none|whether or not a receipt option was offered to the payer.|

#### Enumerated Values

|Property|Value|
|---|---|
|type|OTHER|
|transactionType|REFUND_REQUEST|
|transactionType|PAYMENT|
|status|AWAITING_AUTHORISATION|
|status|AUTHORISED|
|status|AWAITING_MULTI_AUTHORISATION|
|status|NOT_AUTHORISED|
|status|SETTLED|
|status|REJECTED|
|status|ACCEPTED|
|status|RECEIVED|
|status|FUNDS_CONFIRMED|

<h2 id="tocS_PaymentRequestResponse">PaymentRequestResponse</h2>
<!-- backwards compatibility -->
<a id="schemapaymentrequestresponse"></a>
<a id="schema_PaymentRequestResponse"></a>
<a id="tocSpaymentrequestresponse"></a>
<a id="tocspaymentrequestresponse"></a>

```json
{
  "code": "1234abcd",
  "type": "OTHER"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|false|none|The code for this request. Create a URL in this format: `https://payments.fire.com/{code}` and share to your customers.<br>|
|type|string|false|none|The type of Fire Open Payment that was created.|

#### Enumerated Values

|Property|Value|
|---|---|
|type|OTHER|

<h2 id="tocS_PaymentRequest">PaymentRequest</h2>
<!-- backwards compatibility -->
<a id="schemapaymentrequest"></a>
<a id="schema_PaymentRequest"></a>
<a id="tocSpaymentrequest"></a>
<a id="tocspaymentrequest"></a>

```json
{
  "code": "1234abcd",
  "type": "OTHER",
  "direction": "SENT",
  "status": "ACTIVE",
  "currency": "GBP",
  "accountName": "Sterling Account",
  "amount": 1000,
  "description": "test",
  "myRef": "test",
  "dateCreated": "2019-08-22T07:48:56.460Z",
  "icanTo": 1234,
  "orderDetails": {
    "merchantNumber": "1234567",
    "orderId": "6c28a47d-4502-4111",
    "productId": "ZFDAA-1221",
    "customerNumber": "123645",
    "variableReference": "John Doe",
    "comment1": "Additional comments about the transaction",
    "comment2": "Additional comments about the transaction",
    "merchantCustomerIdentification": "CustNum-303863544",
    "deliveryAddressLine1": "12 The Street",
    "deliveryAddressLine2": "The Way",
    "deliveryCity": "London",
    "deliveryPostCode": "EC15155",
    "deliveryCountry": "GB"
  },
  "countTimesViewedPaymentDetailsPage": 0,
  "countTimesViewedSelectBankPage": 0,
  "countTimesViewedConsentPage": 0,
  "countTimesViewedResponsePage": 0,
  "countTimesConsented": 0,
  "countTimesAuthorised": 0,
  "totalAmountAuthorised": 0,
  "countTimesPaid": 0,
  "totalAmountPaid": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|false|none|The code of the payment request called|
|type|string|false|none|The type of Payment Request|
|direction|string|false|none|The direction of the payment request|
|status|string|false|none|The status of the payment request|
|currency|string|false|none|The currency the payment request was sent in|
|accountName|string|false|none|The account associated with the payment request|
|amount|integer(int64)|false|none|The amount of funds associated with the payment request|
|description|string|false|none|The description added to the payment request|
|myRef|string|false|none|The reference added to the payment request|
|dateCreated|string(date-time)|false|none|The date that the payment request was created|
|icanTo|integer(int64)|false|none|The ican associated with the payment request|
|orderDetails|[OrderDetails](#schemaorderdetails)|false|none|none|
|countTimesViewedPaymentDetailsPage|integer(int64)|false|none|The count of the times the Payment Details page was viewed|
|countTimesViewedSelectBankPage|integer(int64)|false|none|The count of the times the Select Bank page was viewed|
|countTimesViewedConsentPage|integer(int64)|false|none|The count of the times the Consent page was viewed|
|countTimesViewedResponsePage|integer(int64)|false|none|The count of the times the Response page was viewed|
|countTimesConsented|integer(int64)|false|none|The count of the times the payment request was consented to|
|countTimesAuthorised|integer(int64)|false|none|The count of the times the payment request was authorised|
|totalAmountAuthorised|integer(int64)|false|none|The amount the payment request was authorised for|
|countTimesPaid|integer(int64)|false|none|The count of the times the payment request was paid|
|totalAmountPaid|integer(int64)|false|none|The total amount paid via the payment request|

<h2 id="tocS_Permission">Permission</h2>
<!-- backwards compatibility -->
<a id="schemapermission"></a>
<a id="schema_Permission"></a>
<a id="tocSpermission"></a>
<a id="tocspermission"></a>

```json
{
  "name": "PERM_BUSINESS_GET_ACCOUNT",
  "requiresElevatedPrivilege": true
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|name|string|false|none|Name of Permission allowed|
|requiresElevatedPrivilege|boolean|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|name|PERM_BUSINESS_GET_ACCOUNT|
|name|PERM_BUSINESS_GET_ACCOUNT_TRANSACTIONS|
|name|PERM_BUSINESS_GET_ACCOUNT_TRANSACTIONS_FILTERED|
|name|PERM_BUSINESS_GET_ACCOUNTS|
|name|PERM_BUSINESS_GET_ACTIVITIES|
|name|PERM_BUSINESS_GET_APP_PERMISSIONS|
|name|PERM_BUSINESS_GET_APPS|
|name|PERM_BUSINESS_GET_CARDS|
|name|PERM_BUSINESS_GET_CONNECTION|
|name|PERM_BUSINESS_GET_CONNECTIONS|
|name|PERM_BUSINESS_GET_FUNDING_SOURCE|
|name|PERM_BUSINESS_GET_FUNDING_SOURCE_TRANSACTIONS|
|name|PERM_BUSINESS_GET_FUNDING_SOURCES|
|name|PERM_BUSINESS_GET_FX_RATE|
|name|PERM_BUSINESS_GET_IDENTITY_DOCUMENTS|
|name|PERM_BUSINESS_GET_LIMITS|
|name|PERM_BUSINESS_GET_ME|
|name|PERM_BUSINESS_GET_MY_AUTHENTICATORSECRET|
|name|PERM_BUSINESS_GET_MY_CARD_PIN|
|name|PERM_BUSINESS_GET_MY_CARD_TRANSACTIONS|
|name|PERM_BUSINESS_GET_MY_CARD_TRANSACTIONS_FILTERED|
|name|PERM_BUSINESS_GET_MY_PINGRID|
|name|PERM_BUSINESS_GET_OPERATING_COUNTRIES|
|name|PERM_BUSINESS_GET_MY_CARDS|
|name|PERM_BUSINESS_GET_PAYMENT_REQUEST_REPORTS|
|name|PERM_BUSINESS_GET_PAYMENT_REQUEST_TRANSACTIONS|
|name|PERM_BUSINESS_GET_PAYMENT_REQUESTS|
|name|PERM_BUSINESS_GET_PAYMENT_REQUEST_PAYMENTS|
|name|PERM_BUSINESS_GET_PUBLIC_PAYMENT_REQUEST|
|name|PERM_BUSINESS_GET_PAYMENT_REQUEST|
|name|PERM_BUSINESS_GET_RATES|
|name|PERM_BUSINESS_GET_SERVICES|
|name|PERM_BUSINESS_GET_USER|
|name|PERM_BUSINESS_GET_USER_ADDRESS|
|name|PERM_BUSINESS_GET_USERS|
|name|PERM_BUSINESS_GET_WEBHOOK_EVENT_TEST|
|name|PERM_BUSINESS_GET_WEBHOOK_TOKENS|
|name|PERM_BUSINESS_GET_WEBHOOKS|
|name|PERM_BUSINESS_GET_MY_NOTIFICATIONS_PUSH|
|name|PERM_BUSINESS_GET_MY_SCAAA|
|name|PERM_BUSINESS_GET_MY_SCAAAS|
|name|PERM_BUSINESS_GET_BATCHES|
|name|PERM_BUSINESS_GET_BATCH|
|name|PERM_BUSINESS_GET_BATCH_INTERNALTRANSFERS|
|name|PERM_BUSINESS_GET_BATCH_BANKTRANSFERS|
|name|PERM_BUSINESS_GET_BATCH_NEWPAYEES|
|name|PERM_BUSINESS_GET_BATCH_APPROVALS|
|name|PERM_BUSINESS_GET_MANDATE|
|name|PERM_BUSINESS_GET_MANDATES|
|name|PERM_BUSINESS_GET_DIRECT_DEBIT|
|name|PERM_BUSINESS_GET_DIRECT_DEBITS|
|name|PERM_BUSINESS_POST_ACCOUNT_WITHDRAWAL|
|name|PERM_BUSINESS_POST_ACCOUNTS|
|name|PERM_BUSINESS_POST_ACCOUNTS_TRANSFER|
|name|PERM_BUSINESS_POST_APPS|
|name|PERM_BUSINESS_POST_CARDS|
|name|PERM_BUSINESS_POST_CONNECTION_EXTERNAL_ACCOUNT_PAY|
|name|PERM_BUSINESS_POST_CONNECTION_PAY|
|name|PERM_BUSINESS_POST_CONNECTION_PAYMENT_REQUESTS|
|name|PERM_BUSINESS_POST_CONNECTIONS|
|name|PERM_BUSINESS_POST_FUNDING_SOURCES|
|name|PERM_BUSINESS_POST_FX_TRANSFER|
|name|PERM_BUSINESS_POST_IDENTITY_DOCUMENTS_POLICY|
|name|PERM_BUSINESS_POST_MY_CARD_ACTIVATE|
|name|PERM_BUSINESS_POST_MY_CARD_BLOCK|
|name|PERM_BUSINESS_POST_MY_CARD_UNBLOCK|
|name|PERM_BUSINESS_POST_MY_PIN_RESET|
|name|PERM_BUSINESS_POST_MY_PIN_RESET_INITIATE|
|name|PERM_BUSINESS_POST_PAYMENT_REQUEST|
|name|PERM_BUSINESS_POST_PIN|
|name|PERM_BUSINESS_POST_USERS|
|name|PERM_BUSINESS_POST_WEBHOOKS|
|name|PERM_BUSINESS_POST_BATCHES|
|name|PERM_BUSINESS_POST_BATCH_INTERNALTRANSFERS|
|name|PERM_BUSINESS_POST_BATCH_BANKTRANSFERS|
|name|PERM_BUSINESS_PUT_ACCOUNT|
|name|PERM_BUSINESS_PUT_APP|
|name|PERM_BUSINESS_PUT_CONNECTION|
|name|PERM_BUSINESS_PUT_FUNDING_SOURCE_ARCHIVE|
|name|PERM_BUSINESS_PUT_IDENTITY|
|name|PERM_BUSINESS_PUT_MY_AUTHENTICATORSECRET|
|name|PERM_BUSINESS_PUT_PAYMENT_REQUEST_STATUS|
|name|PERM_BUSINESS_PUT_REGISTRATION_DETAILS|
|name|PERM_BUSINESS_PUT_USER_DISABLE|
|name|PERM_BUSINESS_PUT_USER_RESEND_EMAIL|
|name|PERM_BUSINESS_PUT_MY_NOTIFICATION_PUSH|
|name|PERM_BUSINESS_PUT_OTHERS_NOTIFICATION_PUSH|
|name|PERM_BUSINESS_PUT_MY_SCAAA|
|name|PERM_BUSINESS_PUT_BATCH|
|name|PERM_BUSINESS_DELETE_CONNECTION|
|name|PERM_BUSINESS_DELETE_IDENTITY_DOCUMENT|
|name|PERM_BUSINESS_DELETE_WEBHOOK|
|name|PERM_BUSINESS_DELETE_BATCH|
|name|PERM_BUSINESS_DELETE_BATCH_INTERNALTRANSFERS|
|name|PERM_BUSINESS_DELETE_BATCH_BANKTRANSFERS|
|name|PERM_BUSINESS_GET_TERMINAL_PAYMENT_REQUEST|
|name|PERM_BUSINESS_GET_TERMINAL_PAYMENT_REQUEST_PAYMENTS|
|name|PERM_BUSINESS_GET_TERMINAL_ACCOUNTS|

<h2 id="tocS_ProprietarySchemeDetails">ProprietarySchemeDetails</h2>
<!-- backwards compatibility -->
<a id="schemaproprietaryschemedetails"></a>
<a id="schema_ProprietarySchemeDetails"></a>
<a id="tocSproprietaryschemedetails"></a>
<a id="tocsproprietaryschemedetails"></a>

```json
[
  {
    "type": "SCT",
    "data": "remittanceInfoUnstructured^FIRE440286865OD1|instructionId^O223151336499079"
  }
]
```

Extra details about the transaction based on the scheme used to make the payment.

<h2 id="tocS_RelatedCard">RelatedCard</h2>
<!-- backwards compatibility -->
<a id="schemarelatedcard"></a>
<a id="schema_RelatedCard"></a>
<a id="tocSrelatedcard"></a>
<a id="tocsrelatedcard"></a>

```json
{
  "cardId": 0,
  "provider": "string",
  "alias": "string",
  "maskedPan": "string",
  "embossCardName": "string",
  "embossBusinessName": "string",
  "expiryDate": "1970-01-01T00:00:00Z"
}
```

Details of the card used (if applicable)

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|cardId|integer(int64)|false|none|none|
|provider|string|false|none|none|
|alias|string|false|none|none|
|maskedPan|string|false|none|none|
|embossCardName|string|false|none|none|
|embossBusinessName|string|false|none|none|
|expiryDate|string(date-time)|false|none|none|

<h2 id="tocS_RelatedPartyCardPayment">RelatedPartyCardPayment</h2>
<!-- backwards compatibility -->
<a id="schemarelatedpartycardpayment"></a>
<a id="schema_RelatedPartyCardPayment"></a>
<a id="tocSrelatedpartycardpayment"></a>
<a id="tocsrelatedpartycardpayment"></a>

```json
{
  "type": "CARD_MERCHANT",
  "cardMerchant": {
    "acquirerIdDe32": 6011329,
    "additionalAmtDe54": "string",
    "authCodeDe38": "177449",
    "billAmt": -1000,
    "billCcy": "978",
    "expiryDate": "string",
    "mccCode": "5521",
    "merchIdDe42": 13152429,
    "merchNameDe43": "ABC Coffee Shop",
    "posDataDe61": 1000030037299999,
    "posTermnlDe41": "80266721",
    "posDataDe22": "051",
    "procCode": "000000",
    "respCodeDe39": "00",
    "retRefNoDe37": 10900006720,
    "statusCode": "00",
    "token": "976307363",
    "txnAmt4d": 1000,
    "txnCcy": "978",
    "txnCtry": "IRL",
    "txnDesc": "ABC Coffee Shop",
    "txnStatCode": "A",
    "txnType": "A",
    "additionalDataDe48": "010X610500000",
    "authorisedByGps": "N",
    "avsResult": "N",
    "mtId": "0100",
    "recordDataDe120": "string",
    "additionalDataDe124": "string"
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|false|none|none|
|cardMerchant|object|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|CARD_MERCHANT|
|type|CARD_ATM|

<h2 id="tocS_RelatedPartyExternalAccount">RelatedPartyExternalAccount</h2>
<!-- backwards compatibility -->
<a id="schemarelatedpartyexternalaccount"></a>
<a id="schema_RelatedPartyExternalAccount"></a>
<a id="tocSrelatedpartyexternalaccount"></a>
<a id="tocsrelatedpartyexternalaccount"></a>

```json
{
  "type": "EXTERNAL_ACCOUNT",
  "account": {
    "id": 0,
    "alias": "Main Account",
    "nsc": "232221",
    "accountNumber": "11111111",
    "bic": "CPAYIE2D",
    "iban": "IE54CPAY99119911111111"
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|false|none|none|
|account|object|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|EXTERNAL_ACCOUNT|

<h2 id="tocS_RelatedPartyFireAccount">RelatedPartyFireAccount</h2>
<!-- backwards compatibility -->
<a id="schemarelatedpartyfireaccount"></a>
<a id="schema_RelatedPartyFireAccount"></a>
<a id="tocSrelatedpartyfireaccount"></a>
<a id="tocsrelatedpartyfireaccount"></a>

```json
{
  "type": "FIRE_ACCOUNT",
  "account": {
    "id": 42,
    "alias": "Main Account",
    "bic": "CPAYIE2D",
    "iban": "IE54CPAY99119911111111",
    "nsc": "232221",
    "accountNumber": "11111111"
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|false|none|none|
|account|object|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|FIRE_ACCOUNT|

<h2 id="tocS_RelatedPartyPayee">RelatedPartyPayee</h2>
<!-- backwards compatibility -->
<a id="schemarelatedpartypayee"></a>
<a id="schema_RelatedPartyPayee"></a>
<a id="tocSrelatedpartypayee"></a>
<a id="tocsrelatedpartypayee"></a>

```json
{
  "type": "WITHDRAWAL_ACCOUNT",
  "account": {
    "id": 123,
    "alias": "Smyth and Co.",
    "nsc": "991199",
    "accountNumber": "00000000",
    "bic": "CPAYIE2D",
    "iban": "IE76CPAY99119900000000"
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|false|none|none|
|account|object|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|WITHDRAWAL_ACCOUNT|

<h2 id="tocS_RelatedParty">RelatedParty</h2>
<!-- backwards compatibility -->
<a id="schemarelatedparty"></a>
<a id="schema_RelatedParty"></a>
<a id="tocSrelatedparty"></a>
<a id="tocsrelatedparty"></a>

```json
{
  "type": "FIRE_ACCOUNT",
  "account": {
    "id": 42,
    "alias": "Main Account",
    "bic": "CPAYIE2D",
    "iban": "IE54CPAY99119911111111",
    "nsc": "232221",
    "accountNumber": "11111111"
  }
}
```

Details of the related third party involved in the transaction.

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*oneOf*|[RelatedPartyFireAccount](#schemarelatedpartyfireaccount)|false|none|none|
|*oneOf*|[RelatedPartyExternalAccount](#schemarelatedpartyexternalaccount)|false|none|none|
|*oneOf*|[RelatedPartyPayee](#schemarelatedpartypayee)|false|none|none|
|*oneOf*|[RelatedPartyCardPayment](#schemarelatedpartycardpayment)|false|none|none|

<h2 id="tocS_To">To</h2>
<!-- backwards compatibility -->
<a id="schemato"></a>
<a id="schema_To"></a>
<a id="tocSto"></a>
<a id="tocsto"></a>

```json
{
  "type": "FIRE_ACCOUNT",
  "account": {
    "type": "FIRE_ACCOUNT",
    "account": {
      "id": 42,
      "alias": "Main Account",
      "bic": "CPAYIE2D",
      "iban": "IE54CPAY99119911111111",
      "nsc": "232221",
      "accountNumber": "11111111"
    }
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|false|none|the type of destination account.|
|account|[RelatedPartyFireAccount](#schemarelatedpartyfireaccount)|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|type|FIRE_ACCOUNT|
|type|WITHDRAWAL_ACCOUNT|

<h2 id="tocS_User">User</h2>
<!-- backwards compatibility -->
<a id="schemauser"></a>
<a id="schema_User"></a>
<a id="tocSuser"></a>
<a id="tocsuser"></a>

```json
{
  "id": 14059,
  "emailAddress": "user@example.com",
  "firstName": "Colm",
  "lastName": "User",
  "mobileNumber": "+353871234567",
  "role": "ADMIN",
  "status": "LIVE",
  "lastlogin": "2012-01-20T11:21:35.000Z",
  "userCvl": "FULL",
  "mobileApplicationDetails": {
    "businessUserId": "14059",
    "mobileApplicationId": "18967",
    "clientID": "EBB10F29-A653-4DBA-9C8C-BA79F72F78B0",
    "status": "LIVE",
    "deviceName": "iPhone",
    "OS": "Android",
    "deviceOSVersion": "14.4"
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer(int64)|false|none|The User ID for this User|
|emailAddress|string|false|none|email address for user|
|firstName|string|false|none|User first name|
|lastName|string|false|none|User second name|
|mobileNumber|string|false|none|User mobile number|
|role|string|false|none|User role|
|status|string|false|none|Status of user|
|lastlogin|string|false|none|Timestamp on when user last logged in.|
|userCvl|string|false|none|Users Cvl type ID (shows up when status is LIVE)|
|mobileApplicationDetails|[MobileApplication](#schemamobileapplication)|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|role|ADMIN|
|role|FULL_USER|
|role|PAYMENT_ONLY_USER|
|role|PAYEE_MANAGEMENT|
|role|READ_ONLY|
|role|CARD_ONLY|
|status|LIVE|
|status|CLOSED|
|status|FROZEN|
|status|INVITE_SENT|
|status|SMS_CODE_SENT|

<h2 id="tocS_NewWebhook">NewWebhook</h2>
<!-- backwards compatibility -->
<a id="schemanewwebhook"></a>
<a id="schema_NewWebhook"></a>
<a id="tocSnewwebhook"></a>
<a id="tocsnewwebhook"></a>

```json
{
  "webhookUrl": "https://example.com/callback",
  "webhookEvents": [
    "LODGEMENT"
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|webhookUrl|string(uri)|false|none|none|
|webhookEvents|[string]|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|webhookEvents|ACCOUNT_CREATED|
|webhookEvents|CARD_CREATED|
|webhookEvents|CARD_ATM_CREDIT|
|webhookEvents|CARD_ATM_CREDIT_REVERSAL|
|webhookEvents|CARD_ATM_DEBIT|
|webhookEvents|CARD_ATM_DEBIT_REVERSAL|
|webhookEvents|CARD_ECOMMERCE_CREDIT|
|webhookEvents|CARD_ECOMMERCE_CREDIT_REVERSAL|
|webhookEvents|CARD_ECOMMERCE_DEBIT|
|webhookEvents|CARD_ECOMMERCE_DEBIT_REVERSAL|
|webhookEvents|CARD_INTERNATIONAL_ATM_CREDIT|
|webhookEvents|CARD_INTERNATIONAL_ATM_CREDIT_REVERSAL|
|webhookEvents|CARD_INTERNATIONAL_ATM_DEBIT|
|webhookEvents|CARD_INTERNATIONAL_ATM_DEBIT_REVERSAL|
|webhookEvents|CARD_INTERNATIONAL_ECOMMERCE_CREDIT|
|webhookEvents|CARD_INTERNATIONAL_ECOMMERCE_CREDIT_REVERSAL|
|webhookEvents|CARD_INTERNATIONAL_ECOMMERCE_DEBIT|
|webhookEvents|CARD_INTERNATIONAL_ECOMMERCE_DEBIT_REVERSAL|
|webhookEvents|CARD_INTERNATIONAL_POS_CONTACT_CREDIT|
|webhookEvents|CARD_INTERNATIONAL_POS_CONTACT_CREDIT_REVERSAL|
|webhookEvents|CARD_INTERNATIONAL_POS_CONTACT_DEBIT|
|webhookEvents|CARD_INTERNATIONAL_POS_CONTACT_DEBIT_REVERSAL|
|webhookEvents|CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT|
|webhookEvents|CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT_REVERSAL|
|webhookEvents|CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT|
|webhookEvents|CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT_REVERSAL|
|webhookEvents|CARD_POS_CONTACT_CREDIT|
|webhookEvents|CARD_POS_CONTACT_CREDIT_REVERSAL|
|webhookEvents|CARD_POS_CONTACT_DEBIT|
|webhookEvents|CARD_POS_CONTACT_DEBIT_REVERSAL|
|webhookEvents|CARD_POS_CONTACTLESS_CREDIT|
|webhookEvents|CARD_POS_CONTACTLESS_CREDIT_REVERSAL|
|webhookEvents|CARD_POS_CONTACTLESS_DEBIT|
|webhookEvents|CARD_POS_CONTACTLESS_DEBIT_REVERSAL|
|webhookEvents|LODGEMENT|
|webhookEvents|INSTANT_LODGEMENT|
|webhookEvents|PAYMENT_RECEIVED|
|webhookEvents|PAYMENT_REQUEST_PAYMENT_AUTHORISED|
|webhookEvents|PAYMENT_REQUEST_PAYMENT_RECEIVED|
|webhookEvents|PIS_LODGEMENT_RECEIVED|

<h2 id="tocS_AccountConfiguration">AccountConfiguration</h2>
<!-- backwards compatibility -->
<a id="schemaaccountconfiguration"></a>
<a id="schema_AccountConfiguration"></a>
<a id="tocSaccountconfiguration"></a>
<a id="tocsaccountconfiguration"></a>

```json
{
  "accountName": "John Doe"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|accountName|string|false|none|This is the name the account will be updated to.|

<h2 id="tocS_Activity">Activity</h2>
<!-- backwards compatibility -->
<a id="schemaactivity"></a>
<a id="schema_Activity"></a>
<a id="tocSactivity"></a>
<a id="tocsactivity"></a>

```json
{
  "id": 7448413,
  "userId": 3138,
  "type": "PAYMENT_MADE",
  "description": "You paid John Doe",
  "relatedIp": "“89.101.154.45”",
  "dateCreated": "“2024-09-10T09:40:54.190Z”"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer(int64)|false|none|Identifier for the fire.com account (assigned by fire.com)|
|userId|integer(int64)|false|none|User id assigned by fire.com|
|type|string|false|none|Type of the activity|
|description|string|false|none|String describing activity|
|relatedIp|string|false|none|IP address related to acivity|
|dateCreated|string|false|none|Date activity was created|

#### Enumerated Values

|Property|Value|
|---|---|
|type|PAYMENT_MADE|
|type|PAYMENT_RECEIVED|
|type|MANUAL_WITHDRAWAL|
|type|EDIT_CARAPIN|
|type|EDIT_PASSWORD|
|type|USER_CREATED|
|type|FUNDING_SOURCE_ADDED|
|type|FUNDING_SOURCE_VALIDATED|
|type|LODGEMENT_RECEIVED|
|type|RESET_PASSWORD|
|type|RESET_CARAPIN|
|type|LOGIN_FAILED|
|type|LOGIN_SUCCESS|
|type|ACCOUNT_CREATED|
|type|INTERNAL_TRANSFER_MADE|
|type|PAYMENT_REQUEST_SENT|
|type|PAYMENT_REQUEST_RECEIVED|
|type|EDIT_ACCOUNT_NAME|
|type|SETTING_ENABLED|
|type|SETTING_DISABLED|
|type|PASSWORD_LOCKED|
|type|CARAPIN_LOCKED|
|type|NATIVE_APPLICATION_REGISTRATION_LOCKED|
|type|NATIVE_APPLICATION_USER_STATUS_CHANGED|
|type|PAYMENT_ACKNOWLEDGED|
|type|WITHDRAWAL_RETURNED|
|type|LODGEMENT_REVERSED|
|type|LODGEMENT_SUSPENDED_INCF_MAX_CPL|
|type|VERIFICATION_EVIDENCE_SUBMITTED|
|type|ANONYMOUS_PAYMENT_RECEIVED|
|type|INCREASE_CVL|
|type|PENDING_PAYMENT_RETURNED|
|type|PAYMENT_FAILED_BASIC_USER_CP_LIMIT_EXCEEDED|
|type|ANONYMOUS_PAYMENT_FAILED_BASIC_USER_CP_LIMIT_EXCEEDED|
|type|UPLOAD_PROFILE_PICTURE|
|type|EDIT_USER_EMAIL_ADDRESS|
|type|TOTP_AUTHENTICATOR_TOKEN_LOCKED|
|type|FX_INTERNAL_TRANSFER_MADE|
|type|PAYMENT_REQUEST_SAVED|
|type|CARD_TOP_UP|
|type|ACCOUNT_CREATED_BY_PAYMENT|
|type|PAYMENT_REQUEST_PAYMENT_RECEIVED|
|type|LODGEMENT_SUSPENDED_BASIC_EXPIRY_REACHED|
|type|LODGEMENT_SUSPENDED_USER_SANCTIONED|
|type|PERSONAL_EMAIL_VERIFIED|
|type|ACCOUNT_CREATED_BY_CARD|
|type|CARD_PAYMENT_POS_CONTACT_DEBIT|
|type|CARD_PAYMENT_POS_CONTACTLESS_DEBIT|
|type|CARD_PAYMENT_ECOMMERCE_DEBIT|
|type|CARD_PAYMENT_ATM_DEBIT|
|type|CARD_PAYMENT_DECLINED|
|type|CARD_PAYMENT_CARD_BLOCKED|
|type|CARD_PAYMENT_CARD_NOT_ACTIVATED|
|type|CARD_PAYMENT_REFUND|
|type|CARD_PAYMENT_AUTH_REVERSAL|
|type|CARD_PAYMENT_FINANCIAL_REVERSAL|
|type|CARD_PAYMENT_FINANCIAL_DIFFERENT_AMOUNT|
|type|CARD_MESSAGE_CHANGE_PIN|
|type|CARD_CREATED|
|type|CARD_ACTIVATED|
|type|CARD_BLOCKED|
|type|CARD_UNBLOCKED|
|type|ARCHIVE_FUNDING_SOURCE|
|type|INTERACTION_MESSAGE_RECEIVED|
|type|BUSINESS_API_APPLICATION_CREATED|
|type|BUSINESS_API_APPLICATION_DELETED|
|type|BUSINESS_MOBILE_APPLICATION_CREATED|
|type|BUSINESS_USER_DISABLED|
|type|BUSINESS_MOBILE_APPLICATION_DELETED|
|type|ANONYMOUS_PAYMENT_REQUEST_PAYMENT_RECEIVED|
|type|SCAAA_PING|
|type|BUSINESS_ADDITIONAL_USER_CREATED|
|type|BUSINESS_BATCH_REQUEST_CANCELLED|
|type|BUSINESS_BATCH_REQUEST_SUBMITTED|
|type|BUSINESS_BATCH_REQUEST_COMPLETED|
|type|BUSINESS_BATCH_REQUEST_SCAAA_SENT|
|type|BUSINESS_BATCH_REQUEST_APPROVED|
|type|BUSINESS_BATCH_REQUEST_REJECTED|
|type|CARD_LINKED_ACCOUNTS_UPDATED|
|type|DIRECT_DEBIT_MANDATE_CREATED|
|type|DIRECT_DEBIT_MANDATE_COMPLETE|
|type|DIRECT_DEBIT_MANDATE_DISALLOWED_BY_ACCOUNT|
|type|DIRECT_DEBIT_CREATED|
|type|DIRECT_DEBIT_CREATED_INSUFFICIENT_FUNDS_AT_PRESENT|
|type|DIRECT_DEBIT_COLLECTED|
|type|DIRECT_DEBIT_UNPAID_INSUFFICIENT_FUNDS|
|type|STAFF_DIRECT_DEBIT_MANDATE_CANCELLED|
|type|STAFF_DIRECT_DEBIT_MANDATE_REJECTED|
|type|STAFF_DIRECT_DEBIT_REJECTED|
|type|BUSINESS_CREATED|
|type|ACCOUNT_DIRECT_DEBITS_ENABLED|
|type|ACCOUNT_DIRECT_DEBITS_DISABLED|
|type|DIRECT_DEBIT_MANDATE_CANCELLED|
|type|DIRECT_DEBIT_MANDATE_UPDATED|
|type|DIRECT_DEBIT_REJECTED|
|type|DIRECT_DEBIT_REFUND|
|type|LOGIN_APPROVAL_REQUESTED|
|type|NEW_PAYEE_APPROVAL_REQUESTED|
|type|APPROVAL_REQUEST_REJECTED|
|type|NEW_USER_APPROVAL_REQUESTED|
|type|PAYMENT_REQUEST_PAYMENT_AUTHORISED|
|type|PAYMENT_REQUEST_PAYMENT_PAID|
|type|BUSINESS_API_APPLICATION_UPDATED|
|type|CARD_PAYMENT_OOB_3DS2_AUTHORISATION_REQUEST|
|type|CARD_PAYMENT_OOB_3DS2_DECLINED|
|type|EDIT_USER_ROLE_APPROVAL_REQUESTED|
|type|BUSINESS_USER_ROLE_CHANGED|
|type|EXCHANGE_RATE_MONTHLY_REPORT_AVAILABLE|
|type|DIRECT_DEBIT_CANCELLED|
|type|DIRECT_DEBIT_REVERSED|
|type|DIRECT_DEBIT_DISALLOWED_BY_ACCOUNT|
|type|CARD_REISSUED|
|type|FX_INTERNATIONAL_WITHDRAWAL_CREATED|
|type|FX_INTERNATIONAL_WITHDRAWAL_FAILED|
|type|FUNDING_SOURCE_FAILED|
|type|STAFF_FUNDING_SOURCE_REJECTED|
|type|STAFF_BUSINESS_USER_LIVE|
|type|NEW_BANK_TRANSFER_APPROVAL_REQUESTED|
|type|EDIT_AUTHORISATION_RULE_APPROVAL_REQUESTED|
|type|CREATE_AUTHORISATION_RULE_APPROVAL_REQUESTED|
|type|BUSINESS_SERVICE_FEE|
|type|BUSINESS_UNCOLLECTED_SERVICE_FEE|

<h2 id="tocS_Address">Address</h2>
<!-- backwards compatibility -->
<a id="schemaaddress"></a>
<a id="schema_Address"></a>
<a id="tocSaddress"></a>
<a id="tocsaddress"></a>

```json
{
  "type": "HOME",
  "address1": "1, Road 1",
  "city": "Dublin",
  "country": {
    "code": "GB",
    "description": "United Kingdom"
  },
  "postcode": "D01 E100"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|false|none|The type of address this is for the user|
|address1|string|false|none|This is the 1st line of the address|
|city|string|false|none|This is the city listed for the address|
|country|[Country](#schemacountry)|false|none|none|
|postcode|string|false|none|This is the postcode listed for the address|

#### Enumerated Values

|Property|Value|
|---|---|
|type|HOME|
|type|BUSINESS|

<h2 id="tocS_BusinessAddress">BusinessAddress</h2>
<!-- backwards compatibility -->
<a id="schemabusinessaddress"></a>
<a id="schema_BusinessAddress"></a>
<a id="tocSbusinessaddress"></a>
<a id="tocsbusinessaddress"></a>

```json
{
  "type": "BUSINESS",
  "address1": "1, 1 street, Dublin",
  "city": "Dublin 1",
  "country": {
    "code": "GB",
    "description": "United Kingdom"
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|false|none|This is the type of account the sender holds|
|address1|string|false|none|This is the address of the sender|
|city|string|false|none|This is the city the sender lives in|
|country|[Country](#schemacountry)|false|none|none|

<h2 id="tocS_BusinessService">BusinessService</h2>
<!-- backwards compatibility -->
<a id="schemabusinessservice"></a>
<a id="schema_BusinessService"></a>
<a id="tocSbusinessservice"></a>
<a id="tocsbusinessservice"></a>

```json
{
  "service": "PAYMENT",
  "currency": {
    "code": "EUR",
    "description": "Euro"
  },
  "feeRule": {
    "feeRuleId": 25816,
    "fixedAmount": 29
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|service|string|false|none|The service type of the action|
|currency|[Currency](#schemacurrency)|false|none|The currency.|
|feeRule|[FeeRule](#schemafeerule)|false|none|The rules around the fee being applied|

#### Enumerated Values

|Property|Value|
|---|---|
|service|PAYMENT|
|service|WITHDRAWAL|
|service|LODGEMENT|
|service|ADD_ACCOUNT|
|service|INTERNAL_TRANSFER|
|service|PAYMENT_REQUEST|
|service|FX_INT_TRANS_FROM|
|service|FX_INT_TRANS_TO|
|service|CARD_TOP_UP|
|service|CREATE_CARD|
|service|NB2P_TO|
|service|NP2B_FROM|
|service|NP2P_TO|
|service|NP2P_FROM|
|service|CARAPAY_TRANSFER_FROM|
|service|CARAPAY_TRANSFER_TO|
|service|CARD_POS_CONTACT_DEBIT|
|service|CARD_POS_CONTACT_CREDIT|
|service|CARD_POS_CONTACTLESS_DEBIT|
|service|CARD_POS_CONTACTLESS_CREDIT|
|service|CARD_ECOMMERCE_DEBIT|
|service|CARD_ECOMMERCE_CREDIT|
|service|CARD_ATM_DEBIT|
|service|CARD_ATM_CREDIT|
|service|CARD_INTERNATIONAL_POS_CONTACT_DEBIT|
|service|CARD_INTERNATIONAL_POS_CONTACT_CREDIT|
|service|CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT|
|service|CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT|
|service|CARD_INTERNATIONAL_ECOMMERCE_DEBIT|
|service|CARD_INTERNATIONAL_ECOMMERCE_CREDIT|
|service|CARD_INTERNATIONAL_ATM_DEBIT|
|service|CARD_INTERNATIONAL_ATM_CREDIT|
|service|CARD_POS_CONTACT_DEBIT_REVERSAL|
|service|CARD_POS_CONTACT_CREDIT_REVERSAL|
|service|CARD_POS_CONTACTLESS_DEBIT_REVERSAL|
|service|CARD_POS_CONTACTLESS_CREDIT_REVERSAL|
|service|CARD_ECOMMERCE_DEBIT_REVERSAL|
|service|CARD_ECOMMERCE_CREDIT_REVERSAL|
|service|CARD_ATM_DEBIT_REVERSAL|
|service|CARD_ATM_CREDIT_REVERSAL|
|service|CARD_INTERNATIONAL_POS_CONTACT_DEBIT_REVERSAL|
|service|CARD_INTERNATIONAL_POS_CONTACT_CREDIT_REVERSAL|
|service|CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT_REVERSAL|
|service|CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT_REVERSAL|
|service|CARD_INTERNATIONAL_ECOMMERCE_DEBIT_REVERSAL|
|service|CARD_INTERNATIONAL_ECOMMERCE_CREDIT_REVERSAL|
|service|CARD_INTERNATIONAL_ATM_DEBIT_REVERSAL|
|service|CARD_INTERNATIONAL_ATM_CREDIT_REVERSAL|
|service|INSTANT_LODGEMENT|
|service|INSTANT_WITHDRAWAL|
|service|INSTANT_WITHDRAWAL_REVERSAL|
|service|INSTANT_WITHDRAWAL_RETURNED|
|service|INSTANT_LODGEMENT_REVERSAL|
|service|INSTANT_LODGEMENT_RETURNED|

<h2 id="tocS_FeeRuleFixedAmount">FeeRuleFixedAmount</h2>
<!-- backwards compatibility -->
<a id="schemafeerulefixedamount"></a>
<a id="schema_FeeRuleFixedAmount"></a>
<a id="tocSfeerulefixedamount"></a>
<a id="tocsfeerulefixedamount"></a>

```json
{
  "feeRuleId": 25816,
  "fixedAmount": 29
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|feeRuleId|integer(int64)|false|none|The ID of the rule|
|fixedAmount|integer(int64)|false|none|This is the fixed amount for the fee for each event|

<h2 id="tocS_FeeRuleMaxMin">FeeRuleMaxMin</h2>
<!-- backwards compatibility -->
<a id="schemafeerulemaxmin"></a>
<a id="schema_FeeRuleMaxMin"></a>
<a id="tocSfeerulemaxmin"></a>
<a id="tocsfeerulemaxmin"></a>

```json
{
  "feeRuleId": 25816,
  "minimumAmount": 10,
  "maximumAmount": 29,
  "fixedPercentage4d": 1000
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|feeRuleId|integer(int64)|false|none|The ID of the rule|
|minimumAmount|integer(int64)|false|none|This is the minimum fee amount that can be charged for an event|
|maximumAmount|integer(int64)|false|none|This is the maximum fee amount that can be charged for an event|
|fixedPercentage4d|integer(int64)|false|none|This is the fixed % amount of a transaction the fee can be|

<h2 id="tocS_FeeRule">FeeRule</h2>
<!-- backwards compatibility -->
<a id="schemafeerule"></a>
<a id="schema_FeeRule"></a>
<a id="tocSfeerule"></a>
<a id="tocsfeerule"></a>

```json
{
  "feeRuleId": 25816,
  "fixedAmount": 29
}
```

The rules around the fee being applied

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*oneOf*|[FeeRuleFixedAmount](#schemafeerulefixedamount)|false|none|none|
|*oneOf*|[FeeRuleMaxMin](#schemafeerulemaxmin)|false|none|none|

<h2 id="tocS_FxRate">FxRate</h2>
<!-- backwards compatibility -->
<a id="schemafxrate"></a>
<a id="schema_FxRate"></a>
<a id="tocSfxrate"></a>
<a id="tocsfxrate"></a>

```json
{
  "provider": "TCC",
  "buyCurrency": "GBP",
  "sellCurrency": "EUR",
  "fixedSide": "SELL",
  "buyAmount": 0,
  "sellAmount": 0,
  "rate4d": 8381
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|provider|string|false|none|The FX transfer provider|
|buyCurrency|string|false|none|The currency the funds will be exchanged to|
|sellCurrency|string|false|none|The currency the funds are currently in|
|fixedSide|string|false|none|The fixed side of the FX transfer|
|buyAmount|integer(int64)|false|none|Amount to buy (in buy currency)|
|sellAmount|integer(int64)|false|none|Amount to sell (in sell currency)|
|rate4d|integer(int64)|false|none|none|

<h2 id="tocS_Item">Item</h2>
<!-- backwards compatibility -->
<a id="schemaitem"></a>
<a id="schema_Item"></a>
<a id="tocSitem"></a>
<a id="tocsitem"></a>

```json
{
  "batchItemUuid": "F2AF3F2B-4406-4199-B249-B354F2CC6019",
  "status": "SUCCEEDED",
  "result": {
    "code": 510001,
    "message": "SUCCESS"
  },
  "dateCreated": "2021-04-04T10:48:53.540Z",
  "lastUpdated": "2021-04-04T10:48:53.540Z",
  "iban": "IE81AIBK96735642764123",
  "accountName": "John Doe",
  "accountHolderName": "John Doe"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|batchItemUuid|string|false|none|A UUID for this item|
|status|string|false|none|status of the batch|
|result|object|false|none|none|
|dateCreated|string(date-time)|false|none|The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z|
|lastUpdated|string(date-time)|false|none|The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z|
|iban|string|false|none|International Banking Account number belonging to the new Payees|
|accountName|string|false|none|The name on the account of the new payee|
|accountHolderName|string|false|none|The name of the new payee|

#### Enumerated Values

|Property|Value|
|---|---|
|status|SUBMITTED|
|status|REMOVED|
|status|SUCCEEDED|
|status|FAILED|

<h2 id="tocS_Level">Level</h2>
<!-- backwards compatibility -->
<a id="schemalevel"></a>
<a id="schema_Level"></a>
<a id="tocSlevel"></a>
<a id="tocslevel"></a>

```json
{
  "type": "SERVICE",
  "service": "CREATE_CARD"
}
```

Details of the level used for the limit

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|*oneOf*|[Service](#schemaservice)|false|none|Utilisation Level Type|
|*oneOf*|[ServiceGroup](#schemaservicegroup)|false|none|none|

<h2 id="tocS_Service">Service</h2>
<!-- backwards compatibility -->
<a id="schemaservice"></a>
<a id="schema_Service"></a>
<a id="tocSservice"></a>
<a id="tocsservice"></a>

```json
{
  "type": "SERVICE",
  "service": "CREATE_CARD"
}
```

Utilisation Level Type

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|false|none|Level Type (always "SERVICE")|
|service|string|false|none|The service type for the limit|

<h2 id="tocS_ServiceGroup">ServiceGroup</h2>
<!-- backwards compatibility -->
<a id="schemaservicegroup"></a>
<a id="schema_ServiceGroup"></a>
<a id="tocSservicegroup"></a>
<a id="tocsservicegroup"></a>

```json
{
  "type": "BUSINESS_WITHDRAWAL_FULL_DAILY_MONETARY_IE",
  "description": "BUSINESS_WITHDRAWAL"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|false|none|This is the service group type|
|description|string|false|none|This is a description of the service group type|

<h2 id="tocS_Limit">Limit</h2>
<!-- backwards compatibility -->
<a id="schemalimit"></a>
<a id="schema_Limit"></a>
<a id="tocSlimit"></a>
<a id="tocslimit"></a>

```json
{
  "limitType": "STATIC_MONETARY",
  "level": {
    "type": "SERVICE",
    "service": "CREATE_CARD"
  },
  "country": {
    "code": "GB",
    "description": "United Kingdom"
  },
  "currency": {
    "code": "EUR",
    "description": "Euro"
  },
  "value": 0,
  "remainingValue": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|limitType|string|false|none|This is type of the limit itself|
|level|[Level](#schemalevel)|false|none|Details of the level used for the limit|
|country|[Country](#schemacountry)|false|none|none|
|currency|[Currency](#schemacurrency)|false|none|The currency.|
|value|integer(int64)|false|none|This the total availability based on the limit type defined|
|remainingValue|integer(int64)|false|none|This is the remaining availability based on the limit type defined|

#### Enumerated Values

|Property|Value|
|---|---|
|limitType|STATIC_MONETARY|
|limitType|STATIC_COUNT|
|limitType|DAILY_MONETARY|
|limitType|DAILY_COUNT|
|limitType|TOTAL_MONETARY|
|limitType|TOTAL_COUNT|

<h2 id="tocS_NewPayeesBatch">NewPayeesBatch</h2>
<!-- backwards compatibility -->
<a id="schemanewpayeesbatch"></a>
<a id="schema_NewPayeesBatch"></a>
<a id="tocSnewpayeesbatch"></a>
<a id="tocsnewpayeesbatch"></a>

```json
{
  "total": 1,
  "items": [
    {
      "batchItemUuid": "F2AF3F2B-4406-4199-B249-B354F2CC6019",
      "status": "SUCCEEDED",
      "result": {
        "code": 510001,
        "message": "SUCCESS"
      },
      "dateCreated": "2021-04-04T10:48:53.540Z",
      "lastUpdated": "2021-04-04T10:48:53.540Z",
      "iban": "IE81AIBK96735642764123",
      "accountName": "John Doe",
      "accountHolderName": "John Doe"
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|total|integer(int64)|false|none|The total number of new Payees|
|items|[[Item](#schemaitem)]|false|none|none|

<h2 id="tocS_PaymentRequestReport">PaymentRequestReport</h2>
<!-- backwards compatibility -->
<a id="schemapaymentrequestreport"></a>
<a id="schema_PaymentRequestReport"></a>
<a id="tocSpaymentrequestreport"></a>
<a id="tocspaymentrequestreport"></a>

```json
{
  "currency": "EUR",
  "amount": 0,
  "numberOfTimes": 0
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|currency|string|false|none|Currency payment request was sent in|
|amount|integer(int64)|false|none|Amount in payment request|
|numberOfTimes|integer(int64)|false|none|Payments made for this amount and currency|

<h2 id="tocS_PaymentRequestSummary">PaymentRequestSummary</h2>
<!-- backwards compatibility -->
<a id="schemapaymentrequestsummary"></a>
<a id="schema_PaymentRequestSummary"></a>
<a id="tocSpaymentrequestsummary"></a>
<a id="tocspaymentrequestsummary"></a>

```json
{
  "accountName": "Euro Account",
  "amount": 0,
  "code": "1234abcd",
  "currency": "EUR",
  "dateCreated": "2024-09-12T14:55:03.857Z",
  "description": "FIRE/John Doe",
  "direction": "SENT",
  "icanTo": 66204,
  "maxNumberPayments": 1,
  "myRef": "Terminal",
  "orderDetails": {
    "merchantNumber": "1234567",
    "orderId": "6c28a47d-4502-4111",
    "productId": "ZFDAA-1221",
    "customerNumber": "123645",
    "variableReference": "John Doe",
    "comment1": "Additional comments about the transaction",
    "comment2": "Additional comments about the transaction",
    "merchantCustomerIdentification": "CustNum-303863544",
    "deliveryAddressLine1": "12 The Street",
    "deliveryAddressLine2": "The Way",
    "deliveryCity": "London",
    "deliveryPostCode": "EC15155",
    "deliveryCountry": "GB"
  },
  "status": "AWAITING_AUTHORISATION",
  "type": "OTHER"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|accountName|string|false|none|Name on the Account|
|amount|integer(int64)|false|none|Amount of the transaction|
|code|string|false|none|The code that was returned when you created the payment request|
|currency|string|false|none|Currency transaction was completed in|
|dateCreated|string|false|none|This is the date the payment was initiated.|
|description|string|false|none|A public facing description of the request. This will be shown to the user when they tap or scan the request. Fire will truncate to 18 characters to ensure it is accepted by all banks. It is safest to use only numbers, letters, spaces and a fullstop (.) Special characters are not accepted by most banks and errors will only occur after the customer has approved the payment.|
|direction|string|false|none|Payment direction|
|icanTo|integer(int64)|false|none|The ican of the account to collect the funds into. Must be one of your fire.com Accounts.|
|maxNumberPayments|integer(int64)|false|none|The max number of people who can pay this request. Must be set to 1 for the ECOMMERCE_GOODS and ECOMMERCE_SERVICES types.|
|myRef|string|false|none|An internal description of the request.|
|orderDetails|[OrderDetails](#schemaorderdetails)|false|none|none|
|status|string|false|none|The status of the transaction|
|type|string|false|none|The type of Fire Open Payment that was created|

#### Enumerated Values

|Property|Value|
|---|---|
|status|AWAITING_AUTHORISATION|
|status|AUTHORISED|
|status|AWAITING_MULTI_AUTHORISATION|
|status|NOT_AUTHORISED|
|status|SETTLED|
|status|REJECTED|
|status|ACCEPTED|
|status|RECEIVED|
|status|FUNDS_CONFIRMED|
|type|OTHER|
|type|DIRECT|
|type|SHAREABLE|
|type|PARTY_TO_PARTY|
|type|BILL_PAYMENT|
|type|ECOMMERCE_GOODS|
|type|ECOMMERCE_SERVICES|

<h2 id="tocS_PaymentRequestsSent">PaymentRequestsSent</h2>
<!-- backwards compatibility -->
<a id="schemapaymentrequestssent"></a>
<a id="schema_PaymentRequestsSent"></a>
<a id="tocSpaymentrequestssent"></a>
<a id="tocspaymentrequestssent"></a>

```json
{
  "total": 3,
  "dateRangeTo": 1726571260003,
  "paymentRequests": [
    {
      "accountName": "Euro Account",
      "amount": 0,
      "code": "1234abcd",
      "currency": "EUR",
      "dateCreated": "2024-09-12T14:55:03.857Z",
      "description": "FIRE/John Doe",
      "direction": "SENT",
      "icanTo": 66204,
      "maxNumberPayments": 1,
      "myRef": "Terminal",
      "orderDetails": {
        "merchantNumber": "1234567",
        "orderId": "6c28a47d-4502-4111",
        "productId": "ZFDAA-1221",
        "customerNumber": "123645",
        "variableReference": "John Doe",
        "comment1": "Additional comments about the transaction",
        "comment2": "Additional comments about the transaction",
        "merchantCustomerIdentification": "CustNum-303863544",
        "deliveryAddressLine1": "12 The Street",
        "deliveryAddressLine2": "The Way",
        "deliveryCity": "London",
        "deliveryPostCode": "EC15155",
        "deliveryCountry": "GB"
      },
      "status": "AWAITING_AUTHORISATION",
      "type": "OTHER"
    }
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|total|integer(int64)|false|none|The total number of payment request payments in the list.|
|dateRangeTo|integer(int64)|false|none|Date Range|
|paymentRequests|[[PaymentRequestSummary](#schemapaymentrequestsummary)]|false|none|none|

<h2 id="tocS_Sender">Sender</h2>
<!-- backwards compatibility -->
<a id="schemasender"></a>
<a id="schema_Sender"></a>
<a id="tocSsender"></a>
<a id="tocssender"></a>

```json
{
  "type": "BUSINESS",
  "name": "johndoe",
  "businessAddress": {
    "type": "BUSINESS",
    "address1": "1, 1 street, Dublin",
    "city": "Dublin 1",
    "country": {
      "code": "GB",
      "description": "United Kingdom"
    }
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|type|string|false|none|This is the type of account the sender holds|
|name|string|false|none|This is the name of the sender|
|businessAddress|[BusinessAddress](#schemabusinessaddress)|false|none|none|

<h2 id="tocS_PublicPaymentRequest">PublicPaymentRequest</h2>
<!-- backwards compatibility -->
<a id="schemapublicpaymentrequest"></a>
<a id="schema_PublicPaymentRequest"></a>
<a id="tocSpublicpaymentrequest"></a>
<a id="tocspublicpaymentrequest"></a>

```json
{
  "code": "abcdefgh",
  "pisp": "FIRE",
  "status": "ACTIVE",
  "currency": {
    "code": "EUR",
    "description": "Euro"
  },
  "amount": 0,
  "description": "test",
  "dateCreated": "2024-09-12T14:55:03.857Z",
  "mandatoryFields": "REFERNCE",
  "sender": {
    "type": "BUSINESS",
    "name": "johndoe",
    "businessAddress": {
      "type": "BUSINESS",
      "address1": "1, 1 street, Dublin",
      "city": "Dublin 1",
      "country": {
        "code": "GB",
        "description": "United Kingdom"
      }
    }
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|string|false|none|This is the payment request code|
|pisp|string|false|none|Payment Initiation Service Provider|
|status|string|false|none|This is the status of the payment request|
|currency|[Currency](#schemacurrency)|false|none|The currency.|
|amount|integer(int64)|false|none|The amount sent in the payment request|
|description|string|false|none|This is the reference description that was added to the payment request|
|dateCreated|string|false|none|This is the date the payment was initiated.|
|mandatoryFields|string|false|none|For the hosted option, these fields will be mandatory for the payer to fill in on the hosted payment page. You can choose to collect any the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or  'comment1’ fields respectively.|
|sender|[Sender](#schemasender)|false|none|none|

<h2 id="tocS_Result">Result</h2>
<!-- backwards compatibility -->
<a id="schemaresult"></a>
<a id="schema_Result"></a>
<a id="tocSresult"></a>
<a id="tocsresult"></a>

```json
{
  "code": 510001,
  "message": "SUCCESS"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|integer(int64)|false|none|This is the code returned indicating response type|
|message|string|false|none|This is the message indicating whether the call was a success|

<h2 id="tocS_WebhookToken">WebhookToken</h2>
<!-- backwards compatibility -->
<a id="schemawebhooktoken"></a>
<a id="schema_WebhookToken"></a>
<a id="tocSwebhooktoken"></a>
<a id="tocswebhooktoken"></a>

```json
{
  "tokenId": 271,
  "publicToken": "1287bbbd-e8a8-4ffe-94e3-911896cafd61",
  "privateToken": "d48c6590-dea2-46bf-b8e1-f715de144aca",
  "active": true,
  "dateCreated": "2017-11-09T15:57:15.710Z"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|tokenId|integer(int64)|false|none|This is the token ID|
|publicToken|string|false|none|This is the public token (key) shared with the client|
|privateToken|string|false|none|This is the private token that Fire keeps|
|active|boolean|false|none|This is whether or not the webhook token is active|
|dateCreated|string(date-time)|false|none|none|

<h2 id="tocS_Webhook">Webhook</h2>
<!-- backwards compatibility -->
<a id="schemawebhook"></a>
<a id="schema_Webhook"></a>
<a id="tocSwebhook"></a>
<a id="tocswebhook"></a>

```json
{
  "id": 411,
  "businessId": 543,
  "webhookUrl": "https://webhook.site/756b7f6b-8c05-4067-93cd-d1cbca824e99",
  "failedSendingCounter": 24
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|id|integer(int64)|false|none|This is the ID for the webhook created|
|businessId|integer(int64)|false|none|This is the associated ID for the business using the webhook|
|webhookUrl|string|false|none|This is the URL where the webhook is embedded|
|failedSendingCounter|integer(int64)|false|none|This is the counter of the number of times the webhook has failed, for any reason|

<h2 id="tocS_WebhookEvent">WebhookEvent</h2>
<!-- backwards compatibility -->
<a id="schemawebhookevent"></a>
<a id="schema_WebhookEvent"></a>
<a id="tocSwebhookevent"></a>
<a id="tocswebhookevent"></a>

```json
{
  "webhook": {
    "id": 411,
    "businessId": 543,
    "webhookUrl": "https://webhook.site/756b7f6b-8c05-4067-93cd-d1cbca824e99",
    "failedSendingCounter": 24
  },
  "events": [
    "CARD_AUTHORISATION"
  ]
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|webhook|[Webhook](#schemawebhook)|false|none|none|
|events|[Events](#schemaevents)|false|none|none|

#### Enumerated Values

|Property|Value|
|---|---|
|events|LODGEMENT_RECEIVED|
|events|PAYMENT_RECEIVED|
|events|PAYMENT_REQUEST_PAYMENT_RECEIVED|
|events|ACCOUNT_CREATED|
|events|CARD_CREATED|
|events|CARD_AUTHORISATION|
|events|CARD_SETTLEMENT|
|events|PAYMENT_REQUEST_PAYMENT_AUTHORISED|
|events|PIS_LODGEMENT_RECEIVE|

<h2 id="tocS_BatchItemBankTransferMode1">BatchItemBankTransferMode1</h2>
<!-- backwards compatibility -->
<a id="schemabatchitembanktransfermode1"></a>
<a id="schema_BatchItemBankTransferMode1"></a>
<a id="tocSbatchitembanktransfermode1"></a>
<a id="tocsbatchitembanktransfermode1"></a>

```json
{
  "icanFrom": 2001,
  "payeeId": 15002,
  "payeeType": "PAYEE_ID",
  "amount": 500,
  "myRef": "Payment to John Smith for Consultancy in device.",
  "yourRef": "ACME LTD - INV 23434"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|icanFrom|integer(int64)|false|none|The Fire account ID for the fire.com account the funds are taken from.|
|payeeId|integer(int64)|false|none|The ID of the existing or automatically created payee|
|payeeType|string|false|none|Use PAYEE_ID if you are paying existing approved payees (Mode 1).|
|amount|integer(int64)|false|none|The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).|
|myRef|string|false|none|The reference on the transaction for your records - not shown to the beneficiary.|
|yourRef|string|false|none|The reference on the transaction - displayed on the beneficiary bank statement.|

#### Enumerated Values

|Property|Value|
|---|---|
|payeeType|PAYEE_ID|

<h2 id="tocS_BatchItemBankTransferMode2">BatchItemBankTransferMode2</h2>
<!-- backwards compatibility -->
<a id="schemabatchitembanktransfermode2"></a>
<a id="schema_BatchItemBankTransferMode2"></a>
<a id="tocSbatchitembanktransfermode2"></a>
<a id="tocsbatchitembanktransfermode2"></a>

```json
{
  "icanFrom": 2001,
  "payeeType": "ACCOUNT_DETAILS",
  "destIban": "IE00AIBK93123412341234",
  "destNsc": "123456",
  "destAccountNumber": "12345678",
  "destAccountHolderName": "John Smith",
  "amount": 500,
  "myRef": "Payment to John Smith for Consultancy in device.",
  "yourRef": "ACME LTD - INV 23434"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|icanFrom|integer(int64)|false|none|The Fire account ID for the fire.com account the funds are taken from.|
|payeeType|string|false|none|Use ACCOUNT_DETAILS if you are providing account numbers/sort codes/IBANs (Mode 2). Specify the account details in the destIban, destAccountHolderName, destNsc or destAccountNumber fields as appropriate.|
|destIban|string|false|none|The destination IBAN if a Euro Bank transfer|
|destNsc|string|false|none|The destination Nsc if a GBP bank transfer|
|destAccountNumber|string|false|none|The destination Account Number if a GBP bank transfer|
|destAccountHolderName|string|false|none|The destination account holder name|
|amount|integer(int64)|false|none|The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).|
|myRef|string|false|none|The reference on the transaction for your records - not shown to the beneficiary.|
|yourRef|string|false|none|The reference on the transaction - displayed on the beneficiary bank statement.|

#### Enumerated Values

|Property|Value|
|---|---|
|payeeType|ACCOUNT_DETAILS|

<h2 id="tocS_BankPayRefundRequest">BankPayRefundRequest</h2>
<!-- backwards compatibility -->
<a id="schemabankpayrefundrequest"></a>
<a id="schema_BankPayRefundRequest"></a>
<a id="tocSbankpayrefundrequest"></a>
<a id="tocsbankpayrefundrequest"></a>

```json
{
  "currency": "EUR",
  "amount": 1000,
  "myRef": "Fees Refunded",
  "description": "Gym Fees Refunded Oct 2020",
  "orderDetails": {
    "merchantNumber": "1234567"
  },
  "reason": "Gym Closed for repairs."
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|currency|string|false|none|Must correspond to the currency of the original payment|
|amount|integer(int64)|false|none|The amount to refund. Must be within a certain percentage of the original payment.|
|myRef|string|false|none|An internal description of the refund request.|
|description|string|false|none|A public facing description of the refund request.|
|orderDetails|object|false|none|none|
|reason|string|false|none|A reason for the refund.|

#### Enumerated Values

|Property|Value|
|---|---|
|currency|EUR|
|currency|GBP|

<h2 id="tocS_BankPayRefundResponse">BankPayRefundResponse</h2>
<!-- backwards compatibility -->
<a id="schemabankpayrefundresponse"></a>
<a id="schema_BankPayRefundResponse"></a>
<a id="tocSbankpayrefundresponse"></a>
<a id="tocsbankpayrefundresponse"></a>

```json
{
  "status": "REQUEST_ACCEPTED",
  "refundRequestUuid": "4ADFB67A-0F5B-4A9A-9D74-34437250045C",
  "paymentUuid": "4ADFB67A-0F5B-4A9A-9D74-34437250045C"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|status|string|false|none|Status of the refund request.|
|refundRequestUuid|string|false|none|The unique id for the refund request|
|paymentUuid|string|false|none|The unique id for the original payment.|

#### Enumerated Values

|Property|Value|
|---|---|
|status|REQUEST_ACCEPTED|
|status|REQUEST_REJECTED|
|status|REJECTED|
|status|RECEIVED|

<h2 id="tocS_AppCreated">AppCreated</h2>
<!-- backwards compatibility -->
<a id="schemaappcreated"></a>
<a id="schema_AppCreated"></a>
<a id="tocSappcreated"></a>
<a id="tocsappcreated"></a>

```json
{
  "clientId": "G0919C06D23D-362A-H5D3-E76D8687D6AE",
  "refreshToken": "9C332CF3-1687-4548-8E0E-55E4F0599800",
  "clientKey": "4ADFB67A-0F5B-4A9A-9D74-34437250045C"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|clientId|string|false|none|This is the ID of client associated with the application|
|refreshToken|string|false|none|This is the refresh token associated with the application|
|clientKey|string|false|none|The Client Key of the new API Application|

<h2 id="tocS_ApiErrorV2">ApiErrorV2</h2>
<!-- backwards compatibility -->
<a id="schemaapierrorv2"></a>
<a id="schema_ApiErrorV2"></a>
<a id="tocSapierrorv2"></a>
<a id="tocsapierrorv2"></a>

```json
{
  "code": 50051,
  "message": "Sorry, we are unable to proceed with your request."
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|integer(int64)|false|none|Error Code|
|message|string|false|none|The error message|

<h2 id="tocS_ApiErrorV3">ApiErrorV3</h2>
<!-- backwards compatibility -->
<a id="schemaapierrorv3"></a>
<a id="schema_ApiErrorV3"></a>
<a id="tocSapierrorv3"></a>
<a id="tocsapierrorv3"></a>

```json
{
  "code": 50051,
  "message": "Sorry, we are unable to proceed with your request."
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|code|integer(int64)|false|none|Error Code|
|message|string|false|none|The error message|

<h2 id="tocS_Events">Events</h2>
<!-- backwards compatibility -->
<a id="schemaevents"></a>
<a id="schema_Events"></a>
<a id="tocSevents"></a>
<a id="tocsevents"></a>

```json
[
  "CARD_AUTHORISATION"
]
```

<h2 id="tocS_WebhookEvents">WebhookEvents</h2>
<!-- backwards compatibility -->
<a id="schemawebhookevents"></a>
<a id="schema_WebhookEvents"></a>
<a id="tocSwebhookevents"></a>
<a id="tocswebhookevents"></a>

```json
[
  {
    "webhook": {
      "id": 411,
      "businessId": 543,
      "webhookUrl": "https://webhook.site/756b7f6b-8c05-4067-93cd-d1cbca824e99",
      "failedSendingCounter": 24
    },
    "events": [
      "CARD_AUTHORISATION"
    ]
  }
]
```

<h2 id="tocS_BatchRequest">BatchRequest</h2>
<!-- backwards compatibility -->
<a id="schemabatchrequest"></a>
<a id="schema_BatchRequest"></a>
<a id="tocSbatchrequest"></a>
<a id="tocsbatchrequest"></a>

```json
{
  "batchItemUuid": "F2AF3F2B-4406-4199-B249-B354F2CC6019",
  "type": "INTERNAL_TRANSFER",
  "status": "PENDING_APPROVAL",
  "sourceName": "Account Information Test",
  "batchName": "Test Batch",
  "jobNumber": "1234optional",
  "currency": "EUR",
  "numberOfItemsSubmitted": 1,
  "valueOfItemsSubmitted": 100,
  "numberOfItemsFailed": 1,
  "valueOfItemsFailed": 100,
  "numberOfItemsSucceeded": 0,
  "valueOfItemsSucceeded": 0,
  "lastUpdated": "2021-04-04T10:48:53.540Z",
  "dateCreated": "2021-04-04T10:48:53.540Z"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|batchItemUuid|string|false|none|A UUID for this item.|
|type|string|false|none|The type of batch|
|status|string|false|none|Status of the batch|
|sourceName|string|false|none|Source name|
|batchName|string|false|none|The name assigned to the batch|
|jobNumber|string|false|none|A name assigned to identiy the batch job executed|
|currency|string|false|none|The currency the batch job is executed in|
|numberOfItemsSubmitted|integer(int64)|false|none|Number of payments in the batch|
|valueOfItemsSubmitted|integer(int64)|false|none|Total value of the payments in the batch|
|numberOfItemsFailed|integer(int64)|false|none|Number of payments in the batch that failed|
|valueOfItemsFailed|integer(int64)|false|none|Total value of failed payments in the batch|
|numberOfItemsSucceeded|integer(int64)|false|none|Number of payments in the batch that succeeded|
|valueOfItemsSucceeded|integer(int64)|false|none|Total value of successful payments in the batch|
|lastUpdated|string(date-time)|false|none|The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z|
|dateCreated|string(date-time)|false|none|The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z|

#### Enumerated Values

|Property|Value|
|---|---|
|type|INTERNAL_TRANSFER|
|type|BANK_TRANSFER|
|type|NEW_PAYEE|
|type|DEPRECATED_LOGIN|
|type|DEPRECATED_MANUALLY_ADDED_NEW_PAYEE|
|type|DEPRECATED_NEW_USER|
|type|INTERNATIONAL_TRANSFER|
|status|PENDING_APPROVAL|
|status|REJECTED|
|status|COMPLETE|
|status|OPEN|
|status|CANCELLED|
|status|PENDING_PARENT_BATCH_APPROVAL|
|status|READY_FOR_PROCESSING|

<h2 id="tocS_BatchItemInternalTransfer">BatchItemInternalTransfer</h2>
<!-- backwards compatibility -->
<a id="schemabatchiteminternaltransfer"></a>
<a id="schema_BatchItemInternalTransfer"></a>
<a id="tocSbatchiteminternaltransfer"></a>
<a id="tocsbatchiteminternaltransfer"></a>

```json
{
  "batchItemUuid": "F2AF3F2B-4406-4199-B249-B354F2CC6019",
  "status": "SUCCEEDED",
  "result": {
    "code": 500001,
    "message": "SUCCESS"
  },
  "dateCreated": "2021-04-04T10:48:53.540Z",
  "lastUpdated": "2021-04-04T10:48:53.540Z",
  "feeAmount": 0,
  "taxAmount": 0,
  "amountAfterCharges": 10000,
  "icanFrom": 2150,
  "icanTo": 1002,
  "amount": 10000,
  "ref": "Testing a transfer via batch",
  "refId": 123782
}
```

The items contained in an internal transfer batch

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|batchItemUuid|string|false|none|A UUID for this item.|
|status|string|false|none|status of the batch if internal trasnfer|
|result|object|false|none|The outcome of the attempted transaction.|
|dateCreated|string(date-time)|false|none|The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z|
|lastUpdated|string(date-time)|false|none|The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z|
|feeAmount|integer(int64)|false|none|The fee charged by fire.com for the payment. In pence or cent.|
|taxAmount|integer(int64)|false|none|Any taxes/duty collected by fire.com for this payments (e.g. stamp duty etc). In pence or cent.|
|amountAfterCharges|integer(int64)|false|none|The amount of the transfer after fees and taxes. in pence or cent.|
|icanFrom|integer(int64)|false|none|The Fire account ID of the source account.|
|icanTo|integer(int64)|false|none|The Fire account ID for the fire.com account the funds are sent to.|
|amount|integer(int64)|false|none|The amount of funds to send. In cent or pence|
|ref|string|false|none|The reference on the transaction.|
|refId|integer(int64)|false|none|The ID of the resulting payment in your account. Can be used to retrieve the transaction using the https://api.fire.com/business/v1/accounts/{accountId}/transactions/{refId} endpoint.|

#### Enumerated Values

|Property|Value|
|---|---|
|status|SUBMITTED|
|status|REMOVED|
|status|SUCCEEDED|
|status|FAILED|

<h2 id="tocS_BatchItemInternationalTransfer">BatchItemInternationalTransfer</h2>
<!-- backwards compatibility -->
<a id="schemabatchiteminternationaltransfer"></a>
<a id="schema_BatchItemInternationalTransfer"></a>
<a id="tocSbatchiteminternationaltransfer"></a>
<a id="tocsbatchiteminternationaltransfer"></a>

```json
{
  "batchItemUuid": "F2AF3F2B-4406-4199-B249-B354F2CC6019",
  "status": "SUCCEEDED",
  "result": {
    "code": 500001,
    "message": "SUCCESS"
  },
  "dateCreated": "2021-04-04T10:48:53.540Z",
  "lastUpdated": "2021-04-04T10:48:53.540Z",
  "feeAmount": 0,
  "taxAmount": 0,
  "amountAfterCharges": 10000,
  "icanFrom": 2150,
  "payeeId": 1234,
  "amount": 10000,
  "paymentReason": "Other",
  "myRef": "Testing a transfer via batch",
  "yourRef": "Testing payee ref"
}
```

The items contained in an internal transfer batch

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|batchItemUuid|string|false|none|A UUID for this item.|
|status|string|false|none|status of the batch if internal trasnfer|
|result|object|false|none|The outcome of the attempted transaction.|
|dateCreated|string(date-time)|false|none|The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z|
|lastUpdated|string(date-time)|false|none|The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z|
|feeAmount|integer(int64)|false|none|The fee charged by fire.com for the payment. In pence or cent.|
|taxAmount|integer(int64)|false|none|Any taxes/duty collected by fire.com for this payments (e.g. stamp duty etc). In pence or cent.|
|amountAfterCharges|integer(int64)|false|none|The amount of the transfer after fees and taxes. in pence or cent.|
|icanFrom|integer(int64)|false|none|The Fire account ID of the source account.|
|payeeId|integer(int64)|false|none|The ID of the payee|
|amount|integer(int64)|false|none|The amount of funds to send. In cent or pence|
|paymentReason|string|false|none|Reason for sending|
|myRef|string|false|none|The reference on the transaction.|
|yourRef|string|false|none|Reference on payee account|

#### Enumerated Values

|Property|Value|
|---|---|
|status|SUBMITTED|
|status|REMOVED|
|status|SUCCEEDED|
|status|FAILED|

<h2 id="tocS_Alias">Alias</h2>
<!-- backwards compatibility -->
<a id="schemaalias"></a>
<a id="schema_Alias"></a>
<a id="tocSalias"></a>
<a id="tocsalias"></a>

```json
{
  "alias": "Mandate1"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|alias|string|false|none|The alias of the mandate|

<h2 id="tocS_LocalDetails">LocalDetails</h2>
<!-- backwards compatibility -->
<a id="schemalocaldetails"></a>
<a id="schema_LocalDetails"></a>
<a id="tocSlocaldetails"></a>
<a id="tocslocaldetails"></a>

```json
{
  "nsc": "232221",
  "accountNumber": "86449007",
  "bic": "CPAYIE2D",
  "iban": "IE93CPAY99119986449007"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|nsc|string|false|none|the Sort Code of the account|
|accountNumber|string|false|none|the account number of the account|
|bic|string|false|none|the BIC of the account|
|iban|string|false|none|the IBAN of the account|

<h2 id="tocS_InternationalDetails">InternationalDetails</h2>
<!-- backwards compatibility -->
<a id="schemainternationaldetails"></a>
<a id="schema_InternationalDetails"></a>
<a id="tocSinternationaldetails"></a>
<a id="tocsinternationaldetails"></a>

```json
{
  "status": "NONE",
  "swiftCode": "TCCLGB2BXXX",
  "iban": "GB12TCCL1234567887654321"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|status|string|false|none|The status associated with the request for international account details.|
|swiftCode|string|false|none|The SWIFT reachable BIC on the account (if it has international account details)|
|iban|string|false|none|The SWIFT reachable IBAN on the account (if it has international account details)|

#### Enumerated Values

|Property|Value|
|---|---|
|status|NONE|
|status|REQUESTED|
|status|LIVE|

<h2 id="tocS_AccountDetails">AccountDetails</h2>
<!-- backwards compatibility -->
<a id="schemaaccountdetails"></a>
<a id="schema_AccountDetails"></a>
<a id="tocSaccountdetails"></a>
<a id="tocsaccountdetails"></a>

```json
{
  "localDetails": {
    "nsc": "232221",
    "accountNumber": "86449007",
    "bic": "CPAYIE2D",
    "iban": "IE93CPAY99119986449007"
  },
  "internationalDetails": {
    "status": "NONE",
    "swiftCode": "TCCLGB2BXXX",
    "iban": "GB12TCCL1234567887654321"
  }
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|localDetails|[LocalDetails](#schemalocaldetails)|false|none|none|
|internationalDetails|[InternationalDetails](#schemainternationaldetails)|false|none|none|

<h2 id="tocS_AccountV2">AccountV2</h2>
<!-- backwards compatibility -->
<a id="schemaaccountv2"></a>
<a id="schema_AccountV2"></a>
<a id="tocSaccountv2"></a>
<a id="tocsaccountv2"></a>

```json
{
  "ican": 42,
  "name": "Main Account",
  "currency": "EUR",
  "balance": 23950,
  "status": "LIVE",
  "accountDetails": {
    "localDetails": {
      "nsc": "232221",
      "accountNumber": "86449007",
      "bic": "CPAYIE2D",
      "iban": "IE93CPAY99119986449007"
    },
    "internationalDetails": {
      "status": "NONE",
      "swiftCode": "TCCLGB2BXXX",
      "iban": "GB12TCCL1234567887654321"
    }
  },
  "defaultAccount": true,
  "directDebitsAllowed": false,
  "fopOnly": false
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|ican|integer(int64)|false|none|identifier for the fire.com account (assigned by fire.com)|
|name|string|false|none|the name the user gives to the account to help them identify it.|
|currency|string|false|none|The currency of the account|
|balance|integer(int64)|false|none|the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).|
|status|string|false|none|Live accounts can be used as normal. Migrated accounts were used before Brexit and are read-only.|
|accountDetails|[AccountDetails](#schemaaccountdetails)|false|none|none|
|defaultAccount|boolean|false|none|true if this is the default account for this currency. This will be the account that general fees are taken from (as opposed to per-transaction fees).|
|directDebitsAllowed|boolean|false|none|Whether or not direct debits can be set up on this account.|
|fopOnly|boolean|false|none|Indicates that this account is for collecting Fire Open Payments only. All other payments to this account will be returned.|

#### Enumerated Values

|Property|Value|
|---|---|
|status|LIVE|
|status|BREXIT_MIGRATED|

<h2 id="tocS_Status">Status</h2>
<!-- backwards compatibility -->
<a id="schemastatus"></a>
<a id="schema_Status"></a>
<a id="tocSstatus"></a>
<a id="tocsstatus"></a>

```json
{
  "status": "ACTIVE"
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|status|string|false|none|The status to update the payment request to|

<h2 id="tocS_PayeeCheck">PayeeCheck</h2>
<!-- backwards compatibility -->
<a id="schemapayeecheck"></a>
<a id="schema_PayeeCheck"></a>
<a id="tocSpayeecheck"></a>
<a id="tocspayeecheck"></a>

```json
{
  "countFullMatch": 1,
  "countPartialMatch": 1,
  "countNoMatch": 1,
  "countUnableToMatch": 1,
  "countPending": 1
}
```

### Properties

|Name|Type|Required|Restrictions|Description|
|---|---|---|---|---|
|countFullMatch|integer(int64)|false|none|none|
|countPartialMatch|integer(int64)|false|none|none|
|countNoMatch|integer(int64)|false|none|none|
|countUnableToMatch|integer(int64)|false|none|The number of payees on which a VoP check was not completed|
|countPending|integer(int64)|false|none|The number of payees awaiting a VoP check result|
