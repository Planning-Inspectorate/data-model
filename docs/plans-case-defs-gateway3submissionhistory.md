## gateway3SubmissionHistory Type

`object` ([Details](plans-case-defs-gateway3submissionhistory.md))

# gateway3SubmissionHistory Properties

| Property                          | Type     | Required | Nullable       | Defined by                                                                                                                                                                     |
| :-------------------------------- | :------- | :------- | :------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [id](#id)                         | `string` | Required | cannot be null | [Local Plans Case](plans-case-defs-gateway3submissionhistory-properties-id.md "plans-case.schema.json#/$defs/gateway3SubmissionHistory/properties/id")                         |
| [decision](#decision)             | `string` | Optional | can be null    | [Local Plans Case](plans-case-defs-gateway3submissionhistory-properties-decision.md "plans-case.schema.json#/$defs/gateway3SubmissionHistory/properties/decision")             |
| [completionDate](#completiondate) | `string` | Optional | can be null    | [Local Plans Case](plans-case-defs-gateway3submissionhistory-properties-completiondate.md "plans-case.schema.json#/$defs/gateway3SubmissionHistory/properties/completionDate") |
| [submittedDate](#submitteddate)   | `string` | Optional | can be null    | [Local Plans Case](plans-case-defs-gateway3submissionhistory-properties-submitteddate.md "plans-case.schema.json#/$defs/gateway3SubmissionHistory/properties/submittedDate")   |

## id

CBOS Internal key of submission

`id`

* is required

* Type: `string`

* cannot be null

* defined in: [Local Plans Case](plans-case-defs-gateway3submissionhistory-properties-id.md "plans-case.schema.json#/$defs/gateway3SubmissionHistory/properties/id")

### id Type

`string`

## decision

Submission decision

`decision`

* is optional

* Type: `string`

* can be null

* defined in: [Local Plans Case](plans-case-defs-gateway3submissionhistory-properties-decision.md "plans-case.schema.json#/$defs/gateway3SubmissionHistory/properties/decision")

### decision Type

`string`

### decision Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value                      | Explanation |
| :------------------------- | :---------- |
| `null`                     |             |
| `"Proceed to examination"` |             |
| `"Resubmission required"`  |             |

## completionDate

Date the LPA submitted this resubmission (set by the front office). Distinct from completionDate which is set by the back office when issuing a decision.

`completionDate`

* is optional

* Type: `string`

* can be null

* defined in: [Local Plans Case](plans-case-defs-gateway3submissionhistory-properties-completiondate.md "plans-case.schema.json#/$defs/gateway3SubmissionHistory/properties/completionDate")

### completionDate Type

`string`

### completionDate Constraints

**date time**: the string must be a date time string, according to [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339 "check the specification")

## submittedDate



`submittedDate`

* is optional

* Type: `string`

* can be null

* defined in: [Local Plans Case](plans-case-defs-gateway3submissionhistory-properties-submitteddate.md "plans-case.schema.json#/$defs/gateway3SubmissionHistory/properties/submittedDate")

### submittedDate Type

`string`

### submittedDate Constraints

**date time**: the string must be a date time string, according to [RFC 3339, section 5.6](https://tools.ietf.org/html/rfc3339 "check the specification")
