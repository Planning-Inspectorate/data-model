## housing Type

`object` ([Details](applications-s62a-application-defs-housing.md))

# housing Properties

| Property                              | Type      | Required | Nullable       | Defined by                                                                                                                                                              |
| :------------------------------------ | :-------- | :------- | :------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [housingTypeId](#housingtypeid)       | `string`  | Required | cannot be null | [S62A Application](applications-s62a-application-defs-housing-properties-housingtypeid.md "s62a-application.schema.json#/$defs/housing/properties/housingTypeId")       |
| [housingType](#housingtype)           | `string`  | Optional | can be null    | [S62A Application](applications-s62a-application-defs-housing-properties-housingtype.md "s62a-application.schema.json#/$defs/housing/properties/housingType")           |
| [occupancyTypeId](#occupancytypeid)   | `string`  | Required | cannot be null | [S62A Application](applications-s62a-application-defs-housing-properties-occupancytypeid.md "s62a-application.schema.json#/$defs/housing/properties/occupancyTypeId")   |
| [occupancyType](#occupancytype)       | `string`  | Optional | can be null    | [S62A Application](applications-s62a-application-defs-housing-properties-occupancytype.md "s62a-application.schema.json#/$defs/housing/properties/occupancyType")       |
| [unitTypeId](#unittypeid)             | `string`  | Required | cannot be null | [S62A Application](applications-s62a-application-defs-housing-properties-unittypeid.md "s62a-application.schema.json#/$defs/housing/properties/unitTypeId")             |
| [unitType](#unittype)                 | `string`  | Optional | can be null    | [S62A Application](applications-s62a-application-defs-housing-properties-unittype.md "s62a-application.schema.json#/$defs/housing/properties/unitType")                 |
| [bedroomsUnknown](#bedroomsunknown)   | `integer` | Optional | can be null    | [S62A Application](applications-s62a-application-defs-housing-properties-bedroomsunknown.md "s62a-application.schema.json#/$defs/housing/properties/bedroomsUnknown")   |
| [bedroomsOne](#bedroomsone)           | `integer` | Optional | can be null    | [S62A Application](applications-s62a-application-defs-housing-properties-bedroomsone.md "s62a-application.schema.json#/$defs/housing/properties/bedroomsOne")           |
| [bedroomsTwo](#bedroomstwo)           | `integer` | Optional | can be null    | [S62A Application](applications-s62a-application-defs-housing-properties-bedroomstwo.md "s62a-application.schema.json#/$defs/housing/properties/bedroomsTwo")           |
| [bedroomsThree](#bedroomsthree)       | `integer` | Optional | can be null    | [S62A Application](applications-s62a-application-defs-housing-properties-bedroomsthree.md "s62a-application.schema.json#/$defs/housing/properties/bedroomsThree")       |
| [bedroomsFourPlus](#bedroomsfourplus) | `integer` | Optional | can be null    | [S62A Application](applications-s62a-application-defs-housing-properties-bedroomsfourplus.md "s62a-application.schema.json#/$defs/housing/properties/bedroomsFourPlus") |
| Additional Properties                 | Any       | Optional | can be null    |                                                                                                                                                                         |

## housingTypeId



`housingTypeId`

* is required

* Type: `string`

* cannot be null

* defined in: [S62A Application](applications-s62a-application-defs-housing-properties-housingtypeid.md "s62a-application.schema.json#/$defs/housing/properties/housingTypeId")

### housingTypeId Type

`string`

### housingTypeId Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value        | Explanation |
| :----------- | :---------- |
| `"existing"` |             |
| `"proposed"` |             |

## housingType



`housingType`

* is optional

* Type: `string`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-housing-properties-housingtype.md "s62a-application.schema.json#/$defs/housing/properties/housingType")

### housingType Type

`string`

### housingType Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value        | Explanation |
| :----------- | :---------- |
| `"Existing"` |             |
| `"Proposed"` |             |
| `null`       |             |

## occupancyTypeId



`occupancyTypeId`

* is required

* Type: `string`

* cannot be null

* defined in: [S62A Application](applications-s62a-application-defs-housing-properties-occupancytypeid.md "s62a-application.schema.json#/$defs/housing/properties/occupancyTypeId")

### occupancyTypeId Type

`string`

### occupancyTypeId Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value                                   | Explanation |
| :-------------------------------------- | :---------- |
| `"market-housing"`                      |             |
| `"social-affordable-intermediate-rent"` |             |
| `"affordable-home-ownership"`           |             |
| `"starter-homes"`                       |             |
| `"self-build-and-custom-build"`         |             |

## occupancyType



`occupancyType`

* is optional

* Type: `string`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-housing-properties-occupancytype.md "s62a-application.schema.json#/$defs/housing/properties/occupancyType")

### occupancyType Type

`string`

### occupancyType Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value                                       | Explanation |
| :------------------------------------------ | :---------- |
| `"Market housing"`                          |             |
| `"Social, affordable or intermediate rent"` |             |
| `"Affordable home ownership"`               |             |
| `"Starter homes"`                           |             |
| `"Self-build and custom build"`             |             |
| `null`                                      |             |

## unitTypeId



`unitTypeId`

* is required

* Type: `string`

* cannot be null

* defined in: [S62A Application](applications-s62a-application-defs-housing-properties-unittypeid.md "s62a-application.schema.json#/$defs/housing/properties/unitTypeId")

### unitTypeId Type

`string`

### unitTypeId Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value                 | Explanation |
| :-------------------- | :---------- |
| `"houses"`            |             |
| `"flats-maisonettes"` |             |
| `"sheltered-housing"` |             |
| `"bedsit-studio"`     |             |
| `"cluster-flats"`     |             |
| `"other"`             |             |

## unitType



`unitType`

* is optional

* Type: `string`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-housing-properties-unittype.md "s62a-application.schema.json#/$defs/housing/properties/unitType")

### unitType Type

`string`

### unitType Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value                 | Explanation |
| :-------------------- | :---------- |
| `"Houses"`            |             |
| `"Flats/maisonettes"` |             |
| `"Sheltered housing"` |             |
| `"Bedsit/studio"`     |             |
| `"Cluster flats"`     |             |
| `"Other"`             |             |
| `null`                |             |

## bedroomsUnknown



`bedroomsUnknown`

* is optional

* Type: `integer`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-housing-properties-bedroomsunknown.md "s62a-application.schema.json#/$defs/housing/properties/bedroomsUnknown")

### bedroomsUnknown Type

`integer`

## bedroomsOne



`bedroomsOne`

* is optional

* Type: `integer`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-housing-properties-bedroomsone.md "s62a-application.schema.json#/$defs/housing/properties/bedroomsOne")

### bedroomsOne Type

`integer`

## bedroomsTwo



`bedroomsTwo`

* is optional

* Type: `integer`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-housing-properties-bedroomstwo.md "s62a-application.schema.json#/$defs/housing/properties/bedroomsTwo")

### bedroomsTwo Type

`integer`

## bedroomsThree



`bedroomsThree`

* is optional

* Type: `integer`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-housing-properties-bedroomsthree.md "s62a-application.schema.json#/$defs/housing/properties/bedroomsThree")

### bedroomsThree Type

`integer`

## bedroomsFourPlus



`bedroomsFourPlus`

* is optional

* Type: `integer`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-housing-properties-bedroomsfourplus.md "s62a-application.schema.json#/$defs/housing/properties/bedroomsFourPlus")

### bedroomsFourPlus Type

`integer`

## Additional Properties

Additional properties are allowed and do not have to follow a specific schema
