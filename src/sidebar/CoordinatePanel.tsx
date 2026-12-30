import type {Shape} from "../types/item.ts";
import React from "react";

function coordinatePanel({ shapes, onDelete, onZoom } :
                         { shapes: Shape[], onDelete: Function, onZoom: Function }) {
    const [expanded, setExpanded] = React.useState<Set<string>>(new Set());

    function toggle(id: string) {
        setExpanded(prev => {
            const next = new Set(prev);

            if (next.has(id)) {
                next.delete(id);
            } else {
                next.add(id);
            }

            return next;
        });
    }

    return (
        <ul className="p-2">
            {shapes.map(shape => (
                <li key={shape.id}>
                    <div className="p-1 flex justify-between">
                        <button className="text-sm font-semibold text-gray-700" onClick={() => toggle(shape.id)}>
                            {expanded.has(shape.id) ? "▼" : "ᐅ"} {shape.name}
                        </button>
                        <div className="flex">
                            <button className="text-sm font-semibold text-gray-700" onClick={() => onZoom(shape.id)}>
                                📍
                            </button>
                            <button className="text-sm font-semibold text-gray-700" onClick={() => onDelete(shape.id)}>
                                🗑
                            </button>
                        </div>
                    </div>

                    {expanded.has(shape.id) && (
                        <div className="mt-2 overflow-x-auto rounded-lg border border-gray-200">
                            <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
                                <thead className="bg-gray-50 font-semibold text-gray-700">
                                    <tr>
                                        <th className="px-4 py-3">Latitude</th>
                                        <th className="px-4 py-3">Longitude</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y font-mono divide-gray-200 bg-white">
                                    { shape.latlng
                                        .map((point, i) => (
                                            <tr key={i}>
                                                <td className="px-4 py-2 text-gray-600">{point.lat.toFixed(6)}</td>
                                                <td className="px-4 py-2 text-gray-600">{point.lng.toFixed(6)}</td>
                                            </tr>
                                        ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </li>
            ))}
        </ul>
    )
}

export default coordinatePanel;