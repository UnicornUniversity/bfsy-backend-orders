export default {
  "type": "object",
  "properties": {
    "itemId": {"type": "string", "minLength": 1, "pattern": "\\S"},
    "quantity": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100
    }
  },
  "required": [
    "itemId",
    "quantity"
  ],
  "additionalProperties": false
};
