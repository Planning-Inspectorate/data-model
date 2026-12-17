## floorspaceArea Type

`object` ([Details](applications-s62a-application-defs-floorspacearea.md))

# floorspaceArea Properties

| Property                                  | Type     | Required | Nullable       | Defined by                                                                                                                                                                                |
| :---------------------------------------- | :------- | :------- | :------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [floorspaceSetId](#floorspacesetid)       | `string` | Required | cannot be null | [S62A Application](applications-s62a-application-defs-floorspacearea-properties-floorspacesetid.md "s62a-application.schema.json#/$defs/floorspaceArea/properties/floorspaceSetId")       |
| [floorspaceSet](#floorspaceset)           | `string` | Optional | can be null    | [S62A Application](applications-s62a-application-defs-floorspacearea-properties-floorspaceset.md "s62a-application.schema.json#/$defs/floorspaceArea/properties/floorspaceSet")           |
| [existingGross](#existinggross)           | `number` | Optional | can be null    | [S62A Application](applications-s62a-application-defs-floorspacearea-properties-existinggross.md "s62a-application.schema.json#/$defs/floorspaceArea/properties/existingGross")           |
| [grossLost](#grosslost)                   | `number` | Optional | can be null    | [S62A Application](applications-s62a-application-defs-floorspacearea-properties-grosslost.md "s62a-application.schema.json#/$defs/floorspaceArea/properties/grossLost")                   |
| [grossProposed](#grossproposed)           | `number` | Optional | can be null    | [S62A Application](applications-s62a-application-defs-floorspacearea-properties-grossproposed.md "s62a-application.schema.json#/$defs/floorspaceArea/properties/grossProposed")           |
| [netAdditionalGross](#netadditionalgross) | `number` | Optional | can be null    | [S62A Application](applications-s62a-application-defs-floorspacearea-properties-netadditionalgross.md "s62a-application.schema.json#/$defs/floorspaceArea/properties/netAdditionalGross") |
| Additional Properties                     | Any      | Optional | can be null    |                                                                                                                                                                                           |

## floorspaceSetId



`floorspaceSetId`

* is required

* Type: `string`

* cannot be null

* defined in: [S62A Application](applications-s62a-application-defs-floorspacearea-properties-floorspacesetid.md "s62a-application.schema.json#/$defs/floorspaceArea/properties/floorspaceSetId")

### floorspaceSetId Type

`string`

### floorspaceSetId Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value             | Explanation |
| :---------------- | :---------- |
| `"standard"`      |             |
| `"shop"`          |             |
| `"net-tradeable"` |             |

## floorspaceSet



`floorspaceSet`

* is optional

* Type: `string`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-floorspacearea-properties-floorspaceset.md "s62a-application.schema.json#/$defs/floorspaceArea/properties/floorspaceSet")

### floorspaceSet Type

`string`

### floorspaceSet Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value                  | Explanation |
| :--------------------- | :---------- |
| `"Floorspace"`         |             |
| `"Shop floorspace"`    |             |
| `"Net tradeable area"` |             |
| `null`                 |             |

## existingGross



`existingGross`

* is optional

* Type: `number`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-floorspacearea-properties-existinggross.md "s62a-application.schema.json#/$defs/floorspaceArea/properties/existingGross")

### existingGross Type

`number`

## grossLost



`grossLost`

* is optional

* Type: `number`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-floorspacearea-properties-grosslost.md "s62a-application.schema.json#/$defs/floorspaceArea/properties/grossLost")

### grossLost Type

`number`

## grossProposed



`grossProposed`

* is optional

* Type: `number`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-floorspacearea-properties-grossproposed.md "s62a-application.schema.json#/$defs/floorspaceArea/properties/grossProposed")

### grossProposed Type

`number`

## netAdditionalGross



`netAdditionalGross`

* is optional

* Type: `number`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-floorspacearea-properties-netadditionalgross.md "s62a-application.schema.json#/$defs/floorspaceArea/properties/netAdditionalGross")

### netAdditionalGross Type

`number`

## Additional Properties

Additional properties are allowed and do not have to follow a specific schema
