# Authentication

## Ory integrate

### Email/Password /login/email

Current in central-lab-portal but need to build for re-use in other web app if needed

```curl
curl --location 'https://ory-oathkeeper.dt-dev.vnsilicon.cloud/api/v1/login/email' \
--header 'Authorization: Bearer ory_st_U0Wdb6EX14tcngNx3IINlR0EinKNyncz' \
--header 'Content-Type: application/json' \
--data-raw '{
}'
```

Response

```json
{
  "request_id": "2dcb7d71d89938d2ce04712b57cf390c",
  "code": 200,
  "message": "Success",
  "message_key": "SUCCESS",
  "data": {}
}
```

### Phone/Pin (Implement) /login/pin

```curl
curl --location 'https://ory-oathkeeper.dt-dev.vnsilicon.cloud/api/v1/login/pin' --header 'Content-Type: application/json' --header 'Cookie: ory_session=ory_st_S9Db7fqmlDg6Ul8sFaeLW8Tvt6VGUUB2' --data '{
  "phone": "+8490909090",
  "pin": "123456"
}'
```

Response

```json
{
  "request_id": "847139920a862ecb083d1add55ff0f4a",
  "code": 200,
  "message": "Success",
  "message_key": "SUCCESS",
  "data": {}
}
```

## Fetch me

- User schema (updating...)

```curl
curl --location 'https://ory-oathkeeper.dt-dev.vnsilicon.cloud/api/v1/profiles/me' \
--header 'Authorization: Bearer ''

```

```json
{
  "request_id": "d9c4b0b82eef85a88fea52f00f4a16f9",
  "code": 200,
  "message": "Success",
  "message_key": "SUCCESS",
  "data": {
    "app": "iam-auth",
    "avatar": null,
    "branch": null,
    "consent_accepted": true,
    "consent_timestamp": "2026-01-07T09:00:00Z",
    "email": "",
    "first_name": "",
    "identity_id": "6447481b-8e73-4e38-899f-e889637de565",
    "last_name": "",
    "nickname": "",
    "phone": "+8490909090"
  }
}
```
