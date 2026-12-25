## inspector Type

`object` ([Details](applications-s62a-application-defs-inspector.md))

# inspector Properties

| Property                        | Type     | Required | Nullable       | Defined by                                                                                                                                                            |
| :------------------------------ | :------- | :------- | :------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [userId](#userid)               | `string` | Required | cannot be null | [S62A Application](applications-s62a-application-defs-inspector-properties-userid.md "s62a-application.schema.json#/$defs/inspector/properties/userId")               |
| [assignedDate](#assigneddate)   | `string` | Optional | can be null    | [S62A Application](applications-s62a-application-defs-inspector-properties-assigneddate.md "s62a-application.schema.json#/$defs/inspector/properties/assignedDate")   |
| [appointedDate](#appointeddate) | `string` | Optional | can be null    | [S62A Application](applications-s62a-application-defs-inspector-properties-appointeddate.md "s62a-application.schema.json#/$defs/inspector/properties/appointedDate") |
| Additional Properties           | Any      | Optional | can be null    |                                                                                                                                                                       |

## userId



`userId`

* is required

* Type: `string`

* cannot be null

* defined in: [S62A Application](applications-s62a-application-defs-inspector-properties-userid.md "s62a-application.schema.json#/$defs/inspector/properties/userId")

### userId Type

`string`

## assignedDate



`assignedDate`

* is optional

* Type: `string`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-inspector-properties-assigneddate.md "s62a-application.schema.json#/$defs/inspector/properties/assignedDate")

### assignedDate Type

`string`

### assignedDate Constraints

**date time**: the string must be a date time string, according to [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339 "check the specification")

## appointedDate



`appointedDate`

* is optional

* Type: `string`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-inspector-properties-appointeddate.md "s62a-application.schema.json#/$defs/inspector/properties/appointedDate")

### appointedDate Type

`string`

### appointedDate Constraints

**date time**: the string must be a date time string, according to [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339 "check the specification")

## Additional Properties

Additional properties are allowed and do not have to follow a specific schema
