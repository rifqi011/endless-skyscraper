import React from "react"

interface HeaderProps {
	height: number
}

export const Header: React.FC<HeaderProps> = ({ height }) => {
	return (
		<div className="fixed top-0 left-0 right-0 bg-white border-b z-50 px-4 py-3">
			<div className="max-w-2xl mx-auto flex justify-between items-center">
				<h1 className="text-lg font-bold">Endless Skyscraper</h1>

				<div className="flex gap-2 items-center text-sm">
					<span className="font-mono font-bold text-2xl">{height}m</span>
				</div>
			</div>
		</div>
	)
}
