## wasteType Type

`object` ([Details](applications-s62a-application-defs-wastetype.md))

# wasteType Properties

| Property                                                | Type     | Required | Nullable       | Defined by                                                                                                                                                                                    |
| :------------------------------------------------------ | :------- | :------- | :------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [wasteTypeId](#wastetypeid)                             | `string` | Required | cannot be null | [S62A Application](applications-s62a-application-defs-wastetype-properties-wastetypeid.md "s62a-application.schema.json#/$defs/wasteType/properties/wasteTypeId")                             |
| [wasteType](#wastetype)                                 | `string` | Optional | can be null    | [S62A Application](applications-s62a-application-defs-wastetype-properties-wastetype.md "s62a-application.schema.json#/$defs/wasteType/properties/wasteType")                                 |
| [voidCapacity](#voidcapacity)                           | `number` | Optional | can be null    | [S62A Application](applications-s62a-application-defs-wastetype-properties-voidcapacity.md "s62a-application.schema.json#/$defs/wasteType/properties/voidCapacity")                           |
| [maxAnnualThroughput](#maxannualthroughput)             | `number` | Optional | can be null    | [S62A Application](applications-s62a-application-defs-wastetype-properties-maxannualthroughput.md "s62a-application.schema.json#/$defs/wasteType/properties/maxAnnualThroughput")             |
| [voidCapacityUnitId](#voidcapacityunitid)               | `string` | Optional | can be null    | [S62A Application](applications-s62a-application-defs-wastetype-properties-voidcapacityunitid.md "s62a-application.schema.json#/$defs/wasteType/properties/voidCapacityUnitId")               |
| [maxAnnualThroughputUnitId](#maxannualthroughputunitid) | `string` | Optional | can be null    | [S62A Application](applications-s62a-application-defs-wastetype-properties-maxannualthroughputunitid.md "s62a-application.schema.json#/$defs/wasteType/properties/maxAnnualThroughputUnitId") |
| Additional Properties                                   | Any      | Optional | can be null    |                                                                                                                                                                                               |

## wasteTypeId



`wasteTypeId`

* is required

* Type: `string`

* cannot be null

* defined in: [S62A Application](applications-s62a-application-defs-wastetype-properties-wastetypeid.md "s62a-application.schema.json#/$defs/wasteType/properties/wasteTypeId")

### wasteTypeId Type

`string`

### wasteTypeId Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value                                      | Explanation |
| :----------------------------------------- | :---------- |
| `"inert-landfill"`                         |             |
| `"non-hazardous-landfill"`                 |             |
| `"hazardous-landfill"`                     |             |
| `"energy-from-waste-incineration"`         |             |
| `"other-incineration"`                     |             |
| `"landfill-gas-generation-plant"`          |             |
| `"pyrolysis-gasification"`                 |             |
| `"metal-recycling-site"`                   |             |
| `"transfer-stations"`                      |             |
| `"material-recovery-recycling-facilities"` |             |
| `"household-civic-amenity-sites"`          |             |
| `"open-windrow-composting"`                |             |
| `"in-vessel-composting"`                   |             |
| `"anaerobic-digestion"`                    |             |
| `"combined-mbt"`                           |             |
| `"sewage-treatment-works"`                 |             |
| `"other-treatment"`                        |             |
| `"recycling-facilities-cde"`               |             |
| `"storage-of-waste"`                       |             |
| `"other-waste-management"`                 |             |
| `"other-developments"`                     |             |
| `"municipal"`                              |             |
| `"construction-demolition-excavation"`     |             |
| `"commercial-and-industrial"`              |             |
| `"hazardous"`                              |             |

## wasteType



`wasteType`

* is optional

* Type: `string`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-wastetype-properties-wastetype.md "s62a-application.schema.json#/$defs/wasteType/properties/wasteType")

### wasteType Type

`string`

### wasteType Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value                                                                   | Explanation |
| :---------------------------------------------------------------------- | :---------- |
| `"Inert landfill"`                                                      |             |
| `"Non-hazardous landfill"`                                              |             |
| `"Hazardous landfill"`                                                  |             |
| `"Energy from waste incineration"`                                      |             |
| `"Other incineration"`                                                  |             |
| `"Landfill gas generation plant"`                                       |             |
| `"Pyrolysis/gasification"`                                              |             |
| `"Metal recycling site"`                                                |             |
| `"Transfer stations"`                                                   |             |
| `"Material recovery/recycling facilities (MRFs)"`                       |             |
| `"Household civic amenity sites"`                                       |             |
| `"Open windrow composting"`                                             |             |
| `"In-vessel composting"`                                                |             |
| `"Anaerobic digestion"`                                                 |             |
| `"Any combined mechanical, biological and/ or thermal treatment (MBT)"` |             |
| `"Sewage treatment works"`                                              |             |
| `"Other treatment"`                                                     |             |
| `"Recycling facilities construction, demolition and excavation waste"`  |             |
| `"Storage of waste"`                                                    |             |
| `"Other waste management"`                                              |             |
| `"Other developments"`                                                  |             |
| `"Municipal"`                                                           |             |
| `"Construction, demolition and excavation"`                             |             |
| `"Commercial and industrial"`                                           |             |
| `"Hazardous"`                                                           |             |
| `null`                                                                  |             |

## voidCapacity



`voidCapacity`

* is optional

* Type: `number`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-wastetype-properties-voidcapacity.md "s62a-application.schema.json#/$defs/wasteType/properties/voidCapacity")

### voidCapacity Type

`number`

## maxAnnualThroughput



`maxAnnualThroughput`

* is optional

* Type: `number`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-wastetype-properties-maxannualthroughput.md "s62a-application.schema.json#/$defs/wasteType/properties/maxAnnualThroughput")

### maxAnnualThroughput Type

`number`

## voidCapacityUnitId



`voidCapacityUnitId`

* is optional

* Type: `string`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-wastetype-properties-voidcapacityunitid.md "s62a-application.schema.json#/$defs/wasteType/properties/voidCapacityUnitId")

### voidCapacityUnitId Type

`string`

### voidCapacityUnitId Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value            | Explanation |
| :--------------- | :---------- |
| `"cubic-metres"` |             |
| `"tonnes"`       |             |
| `"litres"`       |             |
| `null`           |             |

## maxAnnualThroughputUnitId



`maxAnnualThroughputUnitId`

* is optional

* Type: `string`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-wastetype-properties-maxannualthroughputunitid.md "s62a-application.schema.json#/$defs/wasteType/properties/maxAnnualThroughputUnitId")

### maxAnnualThroughputUnitId Type

`string`

### maxAnnualThroughputUnitId Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value            | Explanation |
| :--------------- | :---------- |
| `"cubic-metres"` |             |
| `"tonnes"`       |             |
| `"litres"`       |             |
| `null`           |             |

## Additional Properties

Additional properties are allowed and do not have to follow a specific schema
