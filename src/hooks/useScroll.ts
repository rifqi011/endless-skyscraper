import { useState, useEffect, useRef } from "react"
import { SCROLL_TO_METER_RATIO } from "../constants/building"

export const useScroll = () => {
	const [height, setHeight] = useState(0)
	const scrollContainerRef = useRef<HTMLDivElement>(null)
	const lastScrollHeight = useRef(0)

	useEffect(() => {
		const container = scrollContainerRef.current
		if (!container) return

		const handleScroll = () => {
			const scrolled = container.scrollTop
			const currentHeight = Math.floor(scrolled / SCROLL_TO_METER_RATIO)
			setHeight(currentHeight)

			if (scrolled > lastScrollHeight.current) {
				lastScrollHeight.current = scrolled
			}
		}

		container.addEventListener("scroll", handleScroll)
		return () => container.removeEventListener("scroll", handleScroll)
	}, [])

	return { height, scrollContainerRef }
}
