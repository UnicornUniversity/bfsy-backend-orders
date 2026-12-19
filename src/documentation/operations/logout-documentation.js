export default {
  "summary": "Sign out",
  "security": [
    {
      "bearerAuth": []
    }
  ],
  "responses": {
    "204": {
      "description": "Session revoked"
    },
    "400": {
      "description": "Invalid input",
      "content": {
        "application/json": {
          "schema": {
            "$ref": "#/components/schemas/Error"
          }
        }
      }
    },
    "401": {
      "description": "Unauthenticated",
      "content": {
        "application/json": {
          "schema": {
            "$ref": "#/components/schemas/Error"
          }
        }
      }
    }
  },
  "description": "No request body. Revokes the current session."
};
