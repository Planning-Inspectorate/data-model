## floorspace Type

`object` ([Details](applications-s62a-application-defs-floorspace.md))

# floorspace Properties

| Property                                  | Type      | Required | Nullable       | Defined by                                                                                                                                                                        |
| :---------------------------------------- | :-------- | :------- | :------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [useClassTypeId](#useclasstypeid)         | `string`  | Required | cannot be null | [S62A Application](applications-s62a-application-defs-floorspace-properties-useclasstypeid.md "s62a-application.schema.json#/$defs/floorspace/properties/useClassTypeId")         |
| [useClassType](#useclasstype)             | `string`  | Optional | can be null    | [S62A Application](applications-s62a-application-defs-floorspace-properties-useclasstype.md "s62a-application.schema.json#/$defs/floorspace/properties/useClassType")             |
| [useClassSubtypeId](#useclasssubtypeid)   | `string`  | Optional | can be null    | [S62A Application](applications-s62a-application-defs-floorspace-properties-useclasssubtypeid.md "s62a-application.schema.json#/$defs/floorspace/properties/useClassSubtypeId")   |
| [useClassSubtype](#useclasssubtype)       | `string`  | Optional | can be null    | [S62A Application](applications-s62a-application-defs-floorspace-properties-useclasssubtype.md "s62a-application.schema.json#/$defs/floorspace/properties/useClassSubtype")       |
| [otherTypeOfUse](#othertypeofuse)         | `string`  | Optional | can be null    | [S62A Application](applications-s62a-application-defs-floorspace-properties-othertypeofuse.md "s62a-application.schema.json#/$defs/floorspace/properties/otherTypeOfUse")         |
| [hasRoomsChange](#hasroomschange)         | `boolean` | Optional | can be null    | [S62A Application](applications-s62a-application-defs-floorspace-properties-hasroomschange.md "s62a-application.schema.json#/$defs/floorspace/properties/hasRoomsChange")         |
| [roomsLost](#roomslost)                   | `integer` | Optional | can be null    | [S62A Application](applications-s62a-application-defs-floorspace-properties-roomslost.md "s62a-application.schema.json#/$defs/floorspace/properties/roomsLost")                   |
| [roomsProposed](#roomsproposed)           | `integer` | Optional | can be null    | [S62A Application](applications-s62a-application-defs-floorspace-properties-roomsproposed.md "s62a-application.schema.json#/$defs/floorspace/properties/roomsProposed")           |
| [netAdditionalRooms](#netadditionalrooms) | `integer` | Optional | can be null    | [S62A Application](applications-s62a-application-defs-floorspace-properties-netadditionalrooms.md "s62a-application.schema.json#/$defs/floorspace/properties/netAdditionalRooms") |
| [areas](#areas)                           | `array`   | Optional | cannot be null | [S62A Application](applications-s62a-application-defs-floorspace-properties-areas.md "s62a-application.schema.json#/$defs/floorspace/properties/areas")                           |
| Additional Properties                     | Any       | Optional | can be null    |                                                                                                                                                                                   |

## useClassTypeId



`useClassTypeId`

* is required

* Type: `string`

* cannot be null

* defined in: [S62A Application](applications-s62a-application-defs-floorspace-properties-useclasstypeid.md "s62a-application.schema.json#/$defs/floorspace/properties/useClassTypeId")

### useClassTypeId Type

`string`

### useClassTypeId Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value                                            | Explanation |
| :----------------------------------------------- | :---------- |
| `"b2-general-industrial"`                        |             |
| `"b8-storage-and-distribution"`                  |             |
| `"c1-hotels"`                                    |             |
| `"c2-residential-institutions"`                  |             |
| `"c2a-secure-residential-institutions"`          |             |
| `"e-commercial-business-and-service"`            |             |
| `"f1-learning-and-non-residential-institutions"` |             |
| `"f2-local-community"`                           |             |
| `"other"`                                        |             |

## useClassType



`useClassType`

* is optional

* Type: `string`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-floorspace-properties-useclasstype.md "s62a-application.schema.json#/$defs/floorspace/properties/useClassType")

### useClassType Type

`string`

### useClassType Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value                                              | Explanation |
| :------------------------------------------------- | :---------- |
| `"B2 - General industrial"`                        |             |
| `"B8 - Storage and distribution"`                  |             |
| `"C1 - Hotels"`                                    |             |
| `"C2 - Residential institutions"`                  |             |
| `"C2A - Secure residential institutions"`          |             |
| `"E - Commercial, business and service"`           |             |
| `"F1 - Learning and non-residential institutions"` |             |
| `"F2 - Local community"`                           |             |
| `"Other"`                                          |             |
| `null`                                             |             |

## useClassSubtypeId



`useClassSubtypeId`

* is optional

* Type: `string`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-floorspace-properties-useclasssubtypeid.md "s62a-application.schema.json#/$defs/floorspace/properties/useClassSubtypeId")

### useClassSubtypeId Type

`string`

### useClassSubtypeId Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value                          | Explanation |
| :----------------------------- | :---------- |
| `"e-retail"`                   |             |
| `"e-food-and-drink"`           |             |
| `"e-financial-services"`       |             |
| `"e-professional-services"`    |             |
| `"e-other-service"`            |             |
| `"e-indoor-sports"`            |             |
| `"e-medical-or-health"`        |             |
| `"e-creche"`                   |             |
| `"e-office"`                   |             |
| `"e-research-and-development"` |             |
| `"e-industrial-process"`       |             |
| `"f1-education"`               |             |
| `"f1-display-works-of-art"`    |             |
| `"f1-museum"`                  |             |
| `"f1-public-library"`          |             |
| `"f1-public-hall"`             |             |
| `"f1-public-worship"`          |             |
| `"f1-law-court"`               |             |
| `"f2-essential-goods-shop"`    |             |
| `"f2-community-hall"`          |             |
| `"f2-outdoor-sport"`           |             |
| `"f2-swimming-pool-or-rink"`   |             |
| `null`                         |             |

## useClassSubtype



`useClassSubtype`

* is optional

* Type: `string`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-floorspace-properties-useclasssubtype.md "s62a-application.schema.json#/$defs/floorspace/properties/useClassSubtype")

### useClassSubtype Type

`string`

### useClassSubtype Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value                                                                                                          | Explanation |
| :------------------------------------------------------------------------------------------------------------- | :---------- |
| `"(a) Retail (other than hot food)"`                                                                           |             |
| `"(b) Sale of food and drink"`                                                                                 |             |
| `"(c)(i) Financial services"`                                                                                  |             |
| `"(c)(ii) Professional services (other than health or medical)"`                                               |             |
| `"(c)(iii) Any other service"`                                                                                 |             |
| `"(d) Indoor sports, recreation or fitness"`                                                                   |             |
| `"(e) Medical or health services"`                                                                             |             |
| `"(f) Creche, day nursery"`                                                                                    |             |
| `"(g)(i) Office"`                                                                                              |             |
| `"(g)(ii) Research and development of products or processes"`                                                  |             |
| `"(g)(iii) Any industrial process (that can be carried out within a residential area)"`                        |             |
| `"(a) Education"`                                                                                              |             |
| `"(b) Display works of art"`                                                                                   |             |
| `"(c) Museum"`                                                                                                 |             |
| `"(d) Public library"`                                                                                         |             |
| `"(e) Public hall or exhibition hall"`                                                                         |             |
| `"(f) Public worship or religious instruction"`                                                                |             |
| `"(g) Law court"`                                                                                              |             |
| `"(a) Shop selling essential goods (premises not over 280 m² and no other such facility within 1000m radius)"` |             |
| `"(b) Hall or meeting place for local community (principal use)"`                                              |             |
| `"(c) Outdoor sport or recreation"`                                                                            |             |
| `"(d) Indoor or outdoor swimming pool or skating rink"`                                                        |             |
| `null`                                                                                                         |             |

## otherTypeOfUse



`otherTypeOfUse`

* is optional

* Type: `string`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-floorspace-properties-othertypeofuse.md "s62a-application.schema.json#/$defs/floorspace/properties/otherTypeOfUse")

### otherTypeOfUse Type

`string`

## hasRoomsChange



`hasRoomsChange`

* is optional

* Type: `boolean`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-floorspace-properties-hasroomschange.md "s62a-application.schema.json#/$defs/floorspace/properties/hasRoomsChange")

### hasRoomsChange Type

`boolean`

## roomsLost



`roomsLost`

* is optional

* Type: `integer`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-floorspace-properties-roomslost.md "s62a-application.schema.json#/$defs/floorspace/properties/roomsLost")

### roomsLost Type

`integer`

## roomsProposed



`roomsProposed`

* is optional

* Type: `integer`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-floorspace-properties-roomsproposed.md "s62a-application.schema.json#/$defs/floorspace/properties/roomsProposed")

### roomsProposed Type

`integer`

## netAdditionalRooms



`netAdditionalRooms`

* is optional

* Type: `integer`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-floorspace-properties-netadditionalrooms.md "s62a-application.schema.json#/$defs/floorspace/properties/netAdditionalRooms")

### netAdditionalRooms Type

`integer`

## areas



`areas`

* is optional

* Type: `object[]` ([Details](applications-s62a-application-defs-floorspacearea.md))

* cannot be null

* defined in: [S62A Application](applications-s62a-application-defs-floorspace-properties-areas.md "s62a-application.schema.json#/$defs/floorspace/properties/areas")

### areas Type

`object[]` ([Details](applications-s62a-application-defs-floorspacearea.md))

## Additional Properties

Additional properties are allowed and do not have to follow a specific schema
