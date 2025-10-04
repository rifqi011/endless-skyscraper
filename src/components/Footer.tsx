import React from "react"

export const Footer: React.FC = () => {
	const year = new Date().getFullYear()

	return (
		<div className="fixed bottom-0 left-0 right-0 bg-white border-t px-4 py-3 z-50">
			<div className="max-w-2xl mx-auto text-center">
				<p className="text-sm text-gray-600">
					&copy; {year} <a href="https://rifqibanusafingi.vercel.app" className="underline">Rifqi Banu Safingi</a>
				</p>
			</div>
		</div>
	)
}
