import {
	Gamepad2,
	House,
	MousePointer2,
	Play,
	X,
} from "lucide-react";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";



export default function EscapeMenu({
	isOpen,
	onClose,
	onHome,
	controlMode,
	onControlModeChange,
}) {

	const [tooltipVisible, setTooltipVisible] = useState(false);

	const [tooltipPosition, setTooltipPosition] = useState({
		x: 0,
		y: 0,
	});

	const handleMouseMove = (event) => {
		setTooltipPosition({
			x: event.clientX,
			y: event.clientY,
		});
	};

	const handleMouseEnter = (event) => {
		handleMouseMove(event);
		setTooltipVisible(true);
	};

	const handleMouseLeave = () => {
		setTooltipVisible(false);
	};

	useEffect(() => {
		if (!isOpen) {
			setTooltipVisible(false);
		}
	}, [isOpen]);
	if (!isOpen) return null;

	return (
		<div
			className="escapeMenuOverlay"
			onMouseDown={onClose}
		>
			<div
				className="escapeMenu"
				role="dialog"
				aria-modal="true"
				aria-label="Menu pause"
				onMouseDown={(event) =>
					event.stopPropagation()
				}
			>
				<header className="escapeMenuHeader">
					<div>
						<p className="escapeMenuLabel">MENU ECHAP</p>
					</div>

					<button
						type="button"
						className="escapeMenuClose"
						onClick={onClose}
						aria-label="Fermer le menu"
					>
						<X size={22} />
					</button>
				</header>

				<div className="escapeMenuContent">
					<button
						type="button"
						className="escapeMenuAction"
						onClick={onClose}
					>
						<Play size={22} />

						<span>
							<strong>Resume</strong>
							<small>
								Stay on the actual screen
							</small>
						</span>
					</button>

					<button
						type="button"
						className="escapeMenuAction"
						onClick={onHome}
					>
						<House size={22} />

						<span>
							<strong>
								Home
							</strong>

							<small>
								Go back to start screen
							</small>
						</span>
					</button>

					<div className="escapeMenuSection">
						<span className="escapeMenuSectionTitle">
							Input mode
						</span>

						<div className="escapeMenuModeGrid">
							<button
								type="button"
								className={`escapeMenuMode ${controlMode === "mouse"
									? "active"
									: ""
									}`}
								onClick={() =>
									onControlModeChange(
										"mouse"
									)
								}
							>
								<MousePointer2 size={24} />
								<span>Mouse & Keyboard</span>
							</button>

							<button
								type="button"
								className={`escapeMenuMode ${controlMode === "gamepad" ? "active" : ""
									}`}
								onClick={() => onControlModeChange("gamepad")}
								onMouseEnter={handleMouseEnter}
								onMouseMove={handleMouseMove}
								onMouseLeave={handleMouseLeave}
							>
								<Gamepad2 size={24} />
								<span>Controller</span>
							</button>

							{tooltipVisible && createPortal(
								<div
									className="controllerTooltip"
									role="tooltip"
									style={{
										left: tooltipPosition.x + 25,
										top: tooltipPosition.y - 25,
									}}
								>
									<span className="controllerCommand">
										<span className="controllerKey keyA">A</span>/<span className="controllerKey keyCross">X</span>
										<span>Select / Interact</span>
									</span>

									<span className="controllerCommand">
										<span className="controllerKey keyB">B</span>/<span className="controllerKey keyCircle">O</span>
										<span>Close menu</span>
									</span>

									<span className="controllerCommand">
										<span className="controllerKey">L3</span>
										<span>Move cursor</span>
									</span>

									<span className="controllerCommand">
										<span className="controllerKey">☰</span>
										<span>Open pause menu</span>
									</span>
								</div>,
								document.body
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}