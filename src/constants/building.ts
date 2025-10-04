export const SCROLL_TO_METER_RATIO = 10 //  10 pixels = 1 meter
export const MIN_FLOORS = 50
export const ADDITIONAL_FLOORS = 30

export const BUILDING_SECTIONS = {
	SPIRE: {
		start: 0,
		end: 1,
		pattern: "||",
	},
	TOP_NARROW: {
		start: 1,
		end: 3,
		pattern: "|==|",
	},
	UPPER: {
		start: 3,
		end: 5,
		pattern: "|====|",
	},
	MIDDLE_UPPER: {
		start: 5,
		end: 8,
		pattern: "|======|",
	},
	MIDDLE: {
		start: 8,
		end: 12,
		pattern: "|========|",
	},
	LOWER_MIDDLE: {
		start: 12,
		end: 16,
		pattern: "|==========|",
	},
	LOWER: {
		start: 16,
		end: 22,
		pattern: "|============|",
	},
	MAIN_BODY: {
		pattern: "|[][][][][][][]|",
	},
}
