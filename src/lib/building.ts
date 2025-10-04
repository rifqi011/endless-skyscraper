import { BUILDING_SECTIONS, MIN_FLOORS, ADDITIONAL_FLOORS } from "../constants/building"

export const generateBuildingFloors = (currentHeight: number): string[] => {
	const floors: string[] = []
	const numFloors = Math.max(MIN_FLOORS, currentHeight + ADDITIONAL_FLOORS)

	for (let i = 0; i < numFloors; i++) {
		let floorPattern: string

		if (i === BUILDING_SECTIONS.SPIRE.start) {
			floorPattern = BUILDING_SECTIONS.SPIRE.pattern
		} else if (i >= BUILDING_SECTIONS.TOP_NARROW.start && i < BUILDING_SECTIONS.TOP_NARROW.end) {
			floorPattern = BUILDING_SECTIONS.TOP_NARROW.pattern
		} else if (i >= BUILDING_SECTIONS.UPPER.start && i < BUILDING_SECTIONS.UPPER.end) {
			floorPattern = BUILDING_SECTIONS.UPPER.pattern
		} else if (i >= BUILDING_SECTIONS.MIDDLE_UPPER.start && i < BUILDING_SECTIONS.MIDDLE_UPPER.end) {
			floorPattern = BUILDING_SECTIONS.MIDDLE_UPPER.pattern
		} else if (i >= BUILDING_SECTIONS.MIDDLE.start && i < BUILDING_SECTIONS.MIDDLE.end) {
			floorPattern = BUILDING_SECTIONS.MIDDLE.pattern
		} else if (i >= BUILDING_SECTIONS.LOWER_MIDDLE.start && i < BUILDING_SECTIONS.LOWER_MIDDLE.end) {
			floorPattern = BUILDING_SECTIONS.LOWER_MIDDLE.pattern
		} else if (i >= BUILDING_SECTIONS.LOWER.start && i < BUILDING_SECTIONS.LOWER.end) {
			floorPattern = BUILDING_SECTIONS.LOWER.pattern
		} else {
			floorPattern = BUILDING_SECTIONS.MAIN_BODY.pattern
		}

		floors.push(floorPattern)
	}

	return floors
}
