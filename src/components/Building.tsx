import { generateBuildingFloors } from "../lib/building"

interface BuildingProps {
	height: number
}

export const Building: React.FC<BuildingProps> = ({ height }) => {
	const floors = generateBuildingFloors(height)

	return (
		<div className="text-center">
			{floors.map((floor, index) => (
				<div key={index} className="leading-tight">
					{floor}
				</div>
			))}
		</div>
	)
}
