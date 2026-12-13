"use client";

import { useState } from "react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getPreservedTab, setPreservedTab } from "@/lib/localeTransition";
import ProjectCard from "@/src/components/ProjectCard";

interface ProjectsClientProps {
	projects: ProjectData[];
	allAreasLabel: string;
}

export default function ProjectsClient({ projects, allAreasLabel }: ProjectsClientProps) {
	const techAreas = [
		"all",
		...new Set(projects.map((item) => item.techArea)),
	];

	const [techArea, setTechArea] = useState(() => {
		const saved = getPreservedTab("projects", "all");
		return techAreas.includes(saved) ? saved : "all";
	});

	function handleAreaChange(value: string) {
		setTechArea(value);
		setPreservedTab("projects", value);
	}

	const filteredProjects = projects.filter((project) => {
		return techArea === "all" ? true : project.techArea === techArea;
	});

	return (
		<Tabs value={techArea} onValueChange={handleAreaChange} className="mb-24 xl:mb-48">
			<TabsList className="mx-auto mb-12 grid size-fit dark:border-none md:flex md:border lg:max-w-160">
				{techAreas.map((area) => {
					return (
						<TabsTrigger
							className="w-40.5 capitalize md:w-auto"
							key={area}
							value={area}
						>
							{area === "all" ? allAreasLabel : area}
						</TabsTrigger>
					);
				})}
			</TabsList>

			<div className="grid grid-cols-1 gap-4 text-lg lg:grid-cols-3 xl:mt-8">
				{filteredProjects.map((project) => {
					return (
						<TabsContent value={techArea} key={project.name}>
							<ProjectCard
								category={project.category}
								techArea={project.techArea}
								description={project.description}
								github={project.github}
								image={project.image}
								link={project.link}
								name={project.name}
							/>
						</TabsContent>
					);
				})}
			</div>
		</Tabs>
	);
}
