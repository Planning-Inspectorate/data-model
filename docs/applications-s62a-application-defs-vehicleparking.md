## vehicleParking Type

`object` ([Details](applications-s62a-application-defs-vehicleparking.md))

# vehicleParking Properties

| Property                              | Type      | Required | Nullable       | Defined by                                                                                                                                                                            |
| :------------------------------------ | :-------- | :------- | :------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [vehicleTypeId](#vehicletypeid)       | `string`  | Required | cannot be null | [S62A Application](applications-s62a-application-defs-vehicleparking-properties-vehicletypeid.md "s62a-application.schema.json#/$defs/vehicleParking/properties/vehicleTypeId")       |
| [vehicleType](#vehicletype)           | `string`  | Optional | can be null    | [S62A Application](applications-s62a-application-defs-vehicleparking-properties-vehicletype.md "s62a-application.schema.json#/$defs/vehicleParking/properties/vehicleType")           |
| [otherVehicleType](#othervehicletype) | `string`  | Optional | can be null    | [S62A Application](applications-s62a-application-defs-vehicleparking-properties-othervehicletype.md "s62a-application.schema.json#/$defs/vehicleParking/properties/otherVehicleType") |
| [existingSpaces](#existingspaces)     | `integer` | Optional | can be null    | [S62A Application](applications-s62a-application-defs-vehicleparking-properties-existingspaces.md "s62a-application.schema.json#/$defs/vehicleParking/properties/existingSpaces")     |
| [proposedSpaces](#proposedspaces)     | `integer` | Optional | can be null    | [S62A Application](applications-s62a-application-defs-vehicleparking-properties-proposedspaces.md "s62a-application.schema.json#/$defs/vehicleParking/properties/proposedSpaces")     |
| Additional Properties                 | Any       | Optional | can be null    |                                                                                                                                                                                       |

## vehicleTypeId



`vehicleTypeId`

* is required

* Type: `string`

* cannot be null

* defined in: [S62A Application](applications-s62a-application-defs-vehicleparking-properties-vehicletypeid.md "s62a-application.schema.json#/$defs/vehicleParking/properties/vehicleTypeId")

### vehicleTypeId Type

`string`

### vehicleTypeId Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value                                               | Explanation |
| :-------------------------------------------------- | :---------- |
| `"cars"`                                            |             |
| `"light_goods_vehicles_or_public_carrier_vehicles"` |             |
| `"motorcycles"`                                     |             |
| `"disability_spaces"`                               |             |
| `"cycle_spaces"`                                    |             |
| `"other"`                                           |             |

## vehicleType



`vehicleType`

* is optional

* Type: `string`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-vehicleparking-properties-vehicletype.md "s62a-application.schema.json#/$defs/vehicleParking/properties/vehicleType")

### vehicleType Type

`string`

### vehicleType Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value                                              | Explanation |
| :------------------------------------------------- | :---------- |
| `"Cars"`                                           |             |
| `"Light goods vehicles / public carrier vehicles"` |             |
| `"Motorcycles"`                                    |             |
| `"Disability spaces"`                              |             |
| `"Cycle spaces"`                                   |             |
| `"Other"`                                          |             |
| `null`                                             |             |

## otherVehicleType



`otherVehicleType`

* is optional

* Type: `string`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-vehicleparking-properties-othervehicletype.md "s62a-application.schema.json#/$defs/vehicleParking/properties/otherVehicleType")

### otherVehicleType Type

`string`

## existingSpaces



`existingSpaces`

* is optional

* Type: `integer`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-vehicleparking-properties-existingspaces.md "s62a-application.schema.json#/$defs/vehicleParking/properties/existingSpaces")

### existingSpaces Type

`integer`

## proposedSpaces



`proposedSpaces`

* is optional

* Type: `integer`

* can be null

* defined in: [S62A Application](applications-s62a-application-defs-vehicleparking-properties-proposedspaces.md "s62a-application.schema.json#/$defs/vehicleParking/properties/proposedSpaces")

### proposedSpaces Type

`integer`

## Additional Properties

Additional properties are allowed and do not have to follow a specific schema
