"use client";

import { Briefcase, GraduationCap } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import {
	HoverCard,
	HoverCardContent,
	HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getPreservedTab, setPreservedTab } from "@/lib/localeTransition";

interface AboutTabsProps {
	triggers: TabsTriggersProps[];
	personal: PersonalContent;
	infoData: InfoData[];
	qualificationData: QualificationData[];
	skillData: SkillData[];
	languageSkills: languageSkills;
	tabsQualifications: tabsQualifications;
	tabsSkills: tabsSkills;
}

export default function AboutTabs({
	triggers,
	personal,
	infoData,
	qualificationData,
	skillData,
	languageSkills,
	tabsQualifications,
	tabsSkills,
}: AboutTabsProps) {
	const [activeTab, setActiveTab] = useState(() => {
		const saved = getPreservedTab("about", "personal");
		return triggers.some((trigger) => trigger.value === saved)
			? saved
			: "personal";
	});

	function handleTabChange(value: string) {
		setActiveTab(value);
		setPreservedTab("about", value);
	}

	return (
		<div className="flex-1">
			<Tabs value={activeTab} onValueChange={handleTabChange}>
				<TabsList className="w-full lg:max-w-130 lg:grid lg:grid-cols-3">
					{triggers.map((trigger) => (
						<TabsTrigger
							className="w-40.5 lg:w-auto"
							value={trigger.value}
							key={trigger.value}
						>
							{trigger.title}
						</TabsTrigger>
					))}
				</TabsList>

				<div className="mt-12 text-lg lg:mt-8">
					{/**  PERSONAL */}
					<TabsContent value="personal">
						<div className="text-center lg:text-left max-w-xl">
							<h3 className="h3 mb-4">{personal.title}</h3>
							{personal.content.map((paragraph, index) => (
								<p
									className="paragraph mx-auto max-w-xl lg:mx-0"
									key={index}
								>
									{paragraph}
								</p>
							))}

							<div className="mb-12 grid gap-4 lg:grid-cols-2">
								{infoData.map((item) => (
									<div
										className="mx-auto flex items-center justify-start gap-x-4 md:mx-24 lg:mx-0 bg-shape-color/20 p-2 rounded-2xl min-w-60 border-b-2 dark:bg-shape-color/20"
										key={item.text}
									>
										<div className="text-primary">{item.icon}</div>
										<div className="text-sm md:text-base">{item.text}</div>
									</div>
								))}
							</div>

							<div className="flex flex-col gap-y-2">
								<div className="text-primary">
									{languageSkills.title}
								</div>
								<div className="border-b border-border" />
								<div className="text-sm md:text-base">
									{languageSkills.options.map((lang) => (
										<p key={lang}>{lang}</p>
									))}
								</div>
							</div>
						</div>
					</TabsContent>
					{/** QUALIFICATIONS */}
					<TabsContent value="qualifications">
						<div>
							<h3 className="h3 mb-8 text-center lg:text-left">
								{tabsQualifications.title}
							</h3>

							<div className="grid gap-y-8 md:grid-cols-2">
								{qualificationData.map((section) => (
									<div className="flex flex-col gap-y-6" key={section.title}>
										<div className="flex items-center gap-x-4 text-[22px] text-primary">
											{section.title.toLowerCase().includes("experiência") || section.title.toLowerCase().includes("experience") ? <Briefcase /> : <GraduationCap size={28} />}
											<h4 className="h4 font-medium capitalize">
												{section.title}
											</h4>
										</div>

										<div className="flex flex-col gap-y-8">
											{section.data.map((item) => {
												// Determine if it's experience or education
												const isExperience = 'company' in item;
												const title = isExperience ? item.company : item.university;
												const subtitle = isExperience ? item.role : item.qualification;
												const { years } = item;

												return (
													<div className="group flex gap-x-8" key={`${title}-${subtitle}-${years}`}>
														<div className="relative ml-2 h-21 w-px bg-border">
															<div className="absolute -left-1.25 size-2.75 rounded-full bg-primary transition-all duration-500 group-hover:translate-y-21" />
														</div>
														<div>
															<div className="mb-1 text-lg font-semibold leading-none md:text-xl">
																{title}
															</div>
															<div className="mb-2 text-base leading-none text-muted-foreground md:text-lg">
																{subtitle}
															</div>
															<div className="text-sm font-medium md:text-base">
																{years}
															</div>
														</div>
													</div>
												);
											})}
										</div>
									</div>
								))}
							</div>
						</div>
					</TabsContent>
					{/** SKILLS */}
					<TabsContent value="skills">
						<div className="text-center lg:text-left max-w-xl">
							<div className="mb-12">
								<h3 className="h3 mb-4">{tabsSkills.title}</h3>
								{tabsSkills.content.map((paragraph, index) => (
									<p
										className="paragraph mx-auto max-w-xl lg:mx-0"
										key={index}
									>
										{paragraph}
									</p>
								))}
							</div>
							{skillData.map((section) => (
								<div key={section.title}>
									<h4 className="mb-2 text-xl font-semibold lg:text-left">
										{tabsSkills.tools}
									</h4>
									<div className="mb-4 border-b border-border" />
									<div className="flex justify-center gap-x-8 lg:justify-start">
										{section.data.map((item) => {
											const { imgPath, tool } = item as Tool;
											return (
												<HoverCard key={tool}>
													<div>
														<HoverCardTrigger asChild>
															<Image
																src={imgPath}
																width={48}
																height={48}
																alt={tool}
															/>
														</HoverCardTrigger>
														<HoverCardContent className="w-fit dark:bg-zinc-700/50 bg-zinc-100/50">
															<p className="text-xs text-zinc-400">{tool}</p>
														</HoverCardContent>
													</div>
												</HoverCard>
											);
										})}
									</div>
								</div>
							))}
						</div>
					</TabsContent>
				</div>
			</Tabs>
		</div>
	);
}
