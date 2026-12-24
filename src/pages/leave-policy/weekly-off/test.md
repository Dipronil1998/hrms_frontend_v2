curl --location --request POST 'http://127.0.0.1:8899/v1/organization/create-org-weekly-holiday' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoyMjIsImVtYWlsIjoibWFhdGFyYUB5b3BtYWlsLmNvbSIsInVzZXJfdHlwZSI6InNpbmdsZSIsIm9yZ19pZCI6MjUsIm9yZ2FuaXphdGlvbl9uYW1lIjoibWFhdGFyYSBzb2Z0d2FyZSBwdnQuIGx0ZC4iLCJpYXQiOjE3MzY3NjM3NDMsImV4cCI6MTczNjc2NzM0M30.PjkzyoHbtm2yMO3LNS2S8C4K3IZv-lKY1P3TDQEB_H0' \
--data-raw '{
    "days":1,
    "repeat": "every_week"
}'



curl --location --request POST 'http://127.0.0.1:8899/v1/organization/update-org-weekly-holiday/update/3' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoyMjIsImVtYWlsIjoibWFhdGFyYUB5b3BtYWlsLmNvbSIsInVzZXJfdHlwZSI6InNpbmdsZSIsIm9yZ19pZCI6MjUsIm9yZ2FuaXphdGlvbl9uYW1lIjoibWFhdGFyYSBzb2Z0d2FyZSBwdnQuIGx0ZC4iLCJpYXQiOjE3MzY3NjM3NDMsImV4cCI6MTczNjc2NzM0M30.PjkzyoHbtm2yMO3LNS2S8C4K3IZv-lKY1P3TDQEB_H0' \
--data-raw '{
    "days":3,
    "repeat": "every_week"
}'



curl --location --request GET 'http://127.0.0.1:8899/v1/organization/org-weekly-holiday/3?sunday=true' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoyMjIsImVtYWlsIjoibWFhdGFyYUB5b3BtYWlsLmNvbSIsInVzZXJfdHlwZSI6InNpbmdsZSIsIm9yZ19pZCI6MjUsIm9yZ2FuaXphdGlvbl9uYW1lIjoibWFhdGFyYSBzb2Z0d2FyZSBwdnQuIGx0ZC4iLCJpYXQiOjE3MzY3NjM3NDMsImV4cCI6MTczNjc2NzM0M30.PjkzyoHbtm2yMO3LNS2S8C4K3IZv-lKY1P3TDQEB_H0' \
--data-raw ''


curl --location --request GET 'http://127.0.0.1:8899/v1/organization/org-weekly-holidays' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoyMjIsImVtYWlsIjoibWFhdGFyYUB5b3BtYWlsLmNvbSIsInVzZXJfdHlwZSI6InNpbmdsZSIsIm9yZ19pZCI6MjUsIm9yZ2FuaXphdGlvbl9uYW1lIjoibWFhdGFyYSBzb2Z0d2FyZSBwdnQuIGx0ZC4iLCJpYXQiOjE3MzY3NjM3NDMsImV4cCI6MTczNjc2NzM0M30.PjkzyoHbtm2yMO3LNS2S8C4K3IZv-lKY1P3TDQEB_H0' \
--data-raw ''


curl --location --request DELETE 'http://127.0.0.1:8899/v1/organization/delete-org-weekly-holiday/3?sunday=true' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoyMjIsImVtYWlsIjoibWFhdGFyYUB5b3BtYWlsLmNvbSIsInVzZXJfdHlwZSI6InNpbmdsZSIsIm9yZ19pZCI6MjUsIm9yZ2FuaXphdGlvbl9uYW1lIjoibWFhdGFyYSBzb2Z0d2FyZSBwdnQuIGx0ZC4iLCJpYXQiOjE3MzY3NjM3NDMsImV4cCI6MTczNjc2NzM0M30.PjkzyoHbtm2yMO3LNS2S8C4K3IZv-lKY1P3TDQEB_H0' \
--data-raw ''