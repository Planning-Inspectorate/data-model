## applicantParty Type

`object` ([Details](applications-s62a-application-defs-applicantparty.md))

# applicantParty Properties

| Property                      | Type     | Required | Nullable       | Defined by                                                                                                                                                                    |
| :---------------------------- | :------- | :------- | :------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [roleTypeId](#roletypeid)     | `string` | Required | cannot be null | [S62A Application](applications-s62a-application-defs-applicantparty-properties-roletypeid.md "s62a-application.schema.json#/$defs/applicantParty/properties/roleTypeId")     |
| [roleType](#roletype)         | `string` | Required | cannot be null | [S62A Application](applications-s62a-application-defs-applicantparty-properties-roletype.md "s62a-application.schema.json#/$defs/applicantParty/properties/roleType")         |
| [contact](#contact)           | Merged   | Optional | cannot be null | [S62A Application](applications-s62a-application-defs-applicantparty-properties-contact.md "s62a-application.schema.json#/$defs/applicantParty/properties/contact")           |
| [organisation](#organisation) | Merged   | Optional | cannot be null | [S62A Application](applications-s62a-application-defs-applicantparty-properties-organisation.md "s62a-application.schema.json#/$defs/applicantParty/properties/organisation") |
| Additional Properties         | Any      | Optional | can be null    |                                                                                                                                                                               |

## roleTypeId

Source database value identifying the role of the party in relation to the application.

`roleTypeId`

* is required

* Type: `string`

* cannot be null

* defined in: [S62A Application](applications-s62a-application-defs-applicantparty-properties-roletypeid.md "s62a-application.schema.json#/$defs/applicantParty/properties/roleTypeId")

### roleTypeId Type

`string`

### roleTypeId Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value         | Explanation |
| :------------ | :---------- |
| `"applicant"` |             |

## roleType

Display value corresponding to roleTypeId.

`roleType`

* is required

* Type: `string`

* cannot be null

* defined in: [S62A Application](applications-s62a-application-defs-applicantparty-properties-roletype.md "s62a-application.schema.json#/$defs/applicantParty/properties/roleType")

### roleType Type

`string`

### roleType Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value         | Explanation |
| :------------ | :---------- |
| `"Applicant"` |             |

## contact

Individual contact details associated with the party.

`contact`

* is optional

* Type: merged type ([Details](applications-s62a-application-defs-applicantparty-properties-contact.md))

* cannot be null

* defined in: [S62A Application](applications-s62a-application-defs-applicantparty-properties-contact.md "s62a-application.schema.json#/$defs/applicantParty/properties/contact")

### contact Type

merged type ([Details](applications-s62a-application-defs-applicantparty-properties-contact.md))

any of

* [Untitled undefined type in S62A Application](applications-s62a-application-defs-applicantparty-properties-contact-anyof-0.md "check type definition")

* [Untitled null in S62A Application](applications-s62a-application-defs-applicantparty-properties-contact-anyof-1.md "check type definition")

## organisation

Organisation details associated with the party.

`organisation`

* is optional

* Type: merged type ([Details](applications-s62a-application-defs-applicantparty-properties-organisation.md))

* cannot be null

* defined in: [S62A Application](applications-s62a-application-defs-applicantparty-properties-organisation.md "s62a-application.schema.json#/$defs/applicantParty/properties/organisation")

### organisation Type

merged type ([Details](applications-s62a-application-defs-applicantparty-properties-organisation.md))

any of

* [Untitled undefined type in S62A Application](applications-s62a-application-defs-applicantparty-properties-organisation-anyof-0.md "check type definition")

* [Untitled null in S62A Application](applications-s62a-application-defs-applicantparty-properties-organisation-anyof-1.md "check type definition")

## Additional Properties

Additional properties are allowed and do not have to follow a specific schema
