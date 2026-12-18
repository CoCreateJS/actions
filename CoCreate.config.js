module.exports = {
    "organizationId": "",
    "key": "",
    "host": "",
    "sources": [
        {
            "array": "files",
            "object": {
                "name": "index.html",
                "path": "/docs/actions",
                "pathname": "/docs/actions/index.html",
                "src": "{{./docs/index.html}}",
                "host": [
                    "*"
                ],
                "directory": "actions",
                "content-type": "{{content-type}}",
                "public": "true"
            }
        }
    ]
};