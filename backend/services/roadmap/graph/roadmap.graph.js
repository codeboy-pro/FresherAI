// 3:8

import { StateGraph } from "@langchain/langgraph";
import { RoadmapState } from "./roadmap.state.js";
import roadmapAgent from "../agents/roadmap.agent.js";
import resourceAgent from "../agents/resouce.agent.js";


const graph = new StateGraph(RoadmapState)
.addNode("roadmapAgent",roadmapAgent,)
.addNode("resouceAgent",resourceAgent)
.addEdge("__start__","roadmapAgent")
.addEdge("roadmapAgent","resouceAgent")
.addEdge("resouceAgent","__end__")
.compile()
;

export default graph;
