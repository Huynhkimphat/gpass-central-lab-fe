# Authentication

## Ory integrate

### Email/Password /login/email

Current in central-lab-portal but need to build for re-use in other web app if needed

```curl
curl --location 'https://ory-oathkeeper.dt-dev.vnsilicon.cloud/api/v1/login/email' \
--header 'Authorization: Bearer ory_st_U0Wdb6EX14tcngNx3IINlR0EinKNyncz' \
--header 'Content-Type: application/json' \
--data-raw '{
    "email": "vien.pham@vnsilicon.net",
    "password": "12345Aa@"
}'
```

Response

```json
{
  "request_id": "2dcb7d71d89938d2ce04712b57cf390c",
  "code": 200,
  "message": "Success",
  "message_key": "SUCCESS",
  "data": {
    "session_id": "ff21c4e9-6b51-46dc-98e2-050d0a588d1a",
    "session_token": "ory_st_T7NCqwDaHpKFRcYV19n3ji3RMN94i2pf",
    "refresh_token": "6a6e41305612fba54a9e9ef968e0019dcb07e7a57a26a754c03907659875b501",
    "identity_id": "605fc1ef-bae1-48aa-b9fd-06413073c9ca"
  }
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
  "data": {
    "session_id": "386c6b33-35a5-44cf-a84a-7ab05bbe31a7",
    "session_token": "ory_st_qrvTw6RWGYekCxfk4mVoKGaXg9kYGvOZ",
    "refresh_token": "72c6e4aa55e4a3feb41f83dc2e709fd09dbb230ea19c3652cadc19d67057f3a7",
    "identity_id": "6447481b-8e73-4e38-899f-e889637de565"
  }
}
```

## Fetch me

- User schema (updating...)

```curl
curl --location 'https://ory-oathkeeper.dt-dev.vnsilicon.cloud/api/v1/profiles/me' \
--header 'Authorization: Bearer ory_st_U0Wdb6EX14tcngNx3IINlR0EinKNyncz'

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
