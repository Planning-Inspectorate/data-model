## otherContactParty Type

`object` ([Details](applications-s62a-application-defs-othercontactparty.md))

# otherContactParty Properties

| Property                        | Type     | Required | Nullable       | Defined by                                                                                                                                                                            |
| :------------------------------ | :------- | :------- | :------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [roleTypeId](#roletypeid)       | `string` | Required | cannot be null | [S62A Application](applications-s62a-application-defs-othercontactparty-properties-roletypeid.md "s62a-application.schema.json#/$defs/otherContactParty/properties/roleTypeId")       |
| [roleType](#roletype)           | `string` | Required | cannot be null | [S62A Application](applications-s62a-application-defs-othercontactparty-properties-roletype.md "s62a-application.schema.json#/$defs/otherContactParty/properties/roleType")           |
| [otherRoleType](#otherroletype) | `string` | Optional | can be null    | [S62A Application](applications-s62a-application-defs-othercontactparty-properties-otherroletype.md "s62a-application.schema.json#/$defs/otherContactParty/properties/otherRoleType") |
| [contact](#contact)             | Merged   | Optional | cannot be null | [S62A Application](applications-s62a-application-defs-othercontactparty-properties-contact.md "s62a-application.schema.json#/$defs/otherContactParty/properties/contact")             |
| [organisation](#organisation)   | Merged   | Optional | cannot be null | [S62A Application](applications-s62a-application-defs-othercontactparty-properties-organisation.md "s62a-application.schema.json#/$defs/otherContactParty/properties/organisation")   |
| Additional Properties           | Any      | Optional | can be null    |                                                                                                                                                                                       |

## roleTypeId

Source database value identifying the role of the party in relation to the application.

`roleTypeId`

* is required

* Type: `string`

* cannot be null

* defined in: [S62A Application](applications-s62a-application-defs-othercontactparty-properties-roletypeid.md "s62a-application.schema.json#/$defs/otherContactParty/properties/roleTypeId")

### roleTypeId Type

`string`

### roleTypeId Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value                   | Explanation |
| :---------------------- | :---------- |
| `"interested-party"`    |             |
| `"statutory-consultee"` |             |
| `"councillor"`          |             |
| `"other"`               |             |

## roleType

Display value corresponding to roleTypeId.

`roleType`

* is required

* Type: `string`

* cannot be null

* defined in: [S62A Application](applications-s62a-application-defs-othercontactparty-properties-roletype.md "s62a-application.schema.json#/$defs/otherContactParty/properties/roleType")

### roleType Type

`string`

### roleType Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value                   | Explanation |
| :---------------------- | :---------- |
| `"Interested party"`    |             |
| `"Statutory consultee"` |             |
| `"Councillor"`          |             |
| `"Other"`               |             |

## otherRoleType

Original contact role description where roleTypeId is other.

`otherRoleType`

* is optional

* Type: `string`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-othercontactparty-properties-otherroletype.md "s62a-application.schema.json#/$defs/otherContactParty/properties/otherRoleType")

### otherRoleType Type

`string`

## contact

Individual contact details associated with the party.

`contact`

* is optional

* Type: merged type ([Details](applications-s62a-application-defs-othercontactparty-properties-contact.md))

* cannot be null

* defined in: [S62A Application](applications-s62a-application-defs-othercontactparty-properties-contact.md "s62a-application.schema.json#/$defs/otherContactParty/properties/contact")

### contact Type

merged type ([Details](applications-s62a-application-defs-othercontactparty-properties-contact.md))

any of

* [Untitled undefined type in S62A Application](applications-s62a-application-defs-othercontactparty-properties-contact-anyof-0.md "check type definition")

* [Untitled null in S62A Application](applications-s62a-application-defs-othercontactparty-properties-contact-anyof-1.md "check type definition")

## organisation

Organisation details associated with the party.

`organisation`

* is optional

* Type: merged type ([Details](applications-s62a-application-defs-othercontactparty-properties-organisation.md))

* cannot be null

* defined in: [S62A Application](applications-s62a-application-defs-othercontactparty-properties-organisation.md "s62a-application.schema.json#/$defs/otherContactParty/properties/organisation")

### organisation Type

merged type ([Details](applications-s62a-application-defs-othercontactparty-properties-organisation.md))

any of

* [Untitled undefined type in S62A Application](applications-s62a-application-defs-othercontactparty-properties-organisation-anyof-0.md "check type definition")

* [Untitled null in S62A Application](applications-s62a-application-defs-othercontactparty-properties-organisation-anyof-1.md "check type definition")

## Additional Properties

Additional properties are allowed and do not have to follow a specific schema
