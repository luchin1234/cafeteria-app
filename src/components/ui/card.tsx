import React from "react";
export function Card({ className="", ...p }: any){ return <div className={`border rounded-xl bg-white ${className}`} {...p}/> }
export function CardHeader({ className="", ...p }: any){ return <div className={`p-4 ${className}`} {...p}/> }
export function CardTitle({ className="", ...p }: any){ return <h3 className={`text-lg font-semibold ${className}`} {...p}/> }
export function CardContent({ className="", ...p }: any){ return <div className={`p-4 pt-0 ${className}`} {...p}/> }
