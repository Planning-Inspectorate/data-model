## agentParty Type

`object` ([Details](applications-s62a-application-defs-agentparty.md))

# agentParty Properties

| Property                      | Type     | Required | Nullable       | Defined by                                                                                                                                                            |
| :---------------------------- | :------- | :------- | :------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [roleTypeId](#roletypeid)     | `string` | Required | cannot be null | [S62A Application](applications-s62a-application-defs-agentparty-properties-roletypeid.md "s62a-application.schema.json#/$defs/agentParty/properties/roleTypeId")     |
| [roleType](#roletype)         | `string` | Required | cannot be null | [S62A Application](applications-s62a-application-defs-agentparty-properties-roletype.md "s62a-application.schema.json#/$defs/agentParty/properties/roleType")         |
| [contact](#contact)           | Merged   | Optional | cannot be null | [S62A Application](applications-s62a-application-defs-agentparty-properties-contact.md "s62a-application.schema.json#/$defs/agentParty/properties/contact")           |
| [organisation](#organisation) | Merged   | Optional | cannot be null | [S62A Application](applications-s62a-application-defs-agentparty-properties-organisation.md "s62a-application.schema.json#/$defs/agentParty/properties/organisation") |
| Additional Properties         | Any      | Optional | can be null    |                                                                                                                                                                       |

## roleTypeId

Source database value identifying the role of the party in relation to the application.

`roleTypeId`

* is required

* Type: `string`

* cannot be null

* defined in: [S62A Application](applications-s62a-application-defs-agentparty-properties-roletypeid.md "s62a-application.schema.json#/$defs/agentParty/properties/roleTypeId")

### roleTypeId Type

`string`

### roleTypeId Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value     | Explanation |
| :-------- | :---------- |
| `"agent"` |             |

## roleType

Display value corresponding to roleTypeId.

`roleType`

* is required

* Type: `string`

* cannot be null

* defined in: [S62A Application](applications-s62a-application-defs-agentparty-properties-roletype.md "s62a-application.schema.json#/$defs/agentParty/properties/roleType")

### roleType Type

`string`

### roleType Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value     | Explanation |
| :-------- | :---------- |
| `"Agent"` |             |

## contact

Individual contact details associated with the party.

`contact`

* is optional

* Type: merged type ([Details](applications-s62a-application-defs-agentparty-properties-contact.md))

* cannot be null

* defined in: [S62A Application](applications-s62a-application-defs-agentparty-properties-contact.md "s62a-application.schema.json#/$defs/agentParty/properties/contact")

### contact Type

merged type ([Details](applications-s62a-application-defs-agentparty-properties-contact.md))

any of

* [Untitled undefined type in S62A Application](applications-s62a-application-defs-agentparty-properties-contact-anyof-0.md "check type definition")

* [Untitled null in S62A Application](applications-s62a-application-defs-agentparty-properties-contact-anyof-1.md "check type definition")

## organisation

Organisation details associated with the party.

`organisation`

* is optional

* Type: merged type ([Details](applications-s62a-application-defs-agentparty-properties-organisation.md))

* cannot be null

* defined in: [S62A Application](applications-s62a-application-defs-agentparty-properties-organisation.md "s62a-application.schema.json#/$defs/agentParty/properties/organisation")

### organisation Type

merged type ([Details](applications-s62a-application-defs-agentparty-properties-organisation.md))

any of

* [Untitled undefined type in S62A Application](applications-s62a-application-defs-agentparty-properties-organisation-anyof-0.md "check type definition")

* [Untitled null in S62A Application](applications-s62a-application-defs-agentparty-properties-organisation-anyof-1.md "check type definition")

## Additional Properties

Additional properties are allowed and do not have to follow a specific schema
