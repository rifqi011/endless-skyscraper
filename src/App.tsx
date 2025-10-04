import { useScroll } from "./hooks/useScroll"
import { Header } from "./components/Header"
import { Building } from "./components/Building"
import { Footer } from "./components/Footer"

const App = () => {
	const { height, scrollContainerRef } = useScroll()

	return (
		<div className="h-screen w-screen bg-white">
			<Header height={height} />

			<div ref={scrollContainerRef} className="h-full overflow-y-scroll pt-16 pb-16" style={{ fontFamily: "Courier New, monospace", fontSize: "14px" }}>
				<div className="flex flex-col items-center">
					<div className="h-48"></div>
					<Building height={height} />
				</div>
			</div>

			<Footer />
		</div>
	)
}

export default App
