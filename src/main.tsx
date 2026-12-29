import React from "react"
import { MotionConfig } from "framer-motion"
import ReactDOM from "react-dom/client"
import { BentoGridGalleryDemo } from "@/components/demo"
import "./index.css"
ReactDOM.createRoot(document.getElementById("root")!).render(<React.StrictMode><MotionConfig reducedMotion="user"><BentoGridGalleryDemo /></MotionConfig></React.StrictMode>)
