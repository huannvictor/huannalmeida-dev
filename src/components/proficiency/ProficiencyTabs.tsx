"use client";

import { useState } from "react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getPreservedTab, setPreservedTab } from "@/lib/localeTransition";

import ProficiencyCard from "./ProficiencyCard";

interface ProficiencyTabsProps {
	categories: ProficiencyCategory[];
}

export default function ProficiencyTabs({ categories }: ProficiencyTabsProps) {
	const defaultTab = categories[0]?.id ?? "languages";
	const [activeTab, setActiveTab] = useState(() => {
		const saved = getPreservedTab("proficiency", defaultTab);
		return categories.some((category) => category.id === saved)
			? saved
			: defaultTab;
	});

	function handleTabChange(value: string) {
		setActiveTab(value);
		setPreservedTab("proficiency", value);
	}

	return (
		<Tabs value={activeTab} onValueChange={handleTabChange} className="mx-auto max-w-5xl">
			<div className="mb-8 flex justify-center lg:mb-12">
				<TabsList className="grid h-auto w-full max-w-3xl grid-cols-1 gap-1.5 rounded-2xl p-2 sm:grid-cols-2 lg:grid-cols-4 lg:rounded-[30px]">
					{categories.map((category) => (
						<TabsTrigger
							key={category.id}
							value={category.id}
							className="h-11 w-full rounded-xl px-4 text-sm font-medium lg:rounded-full"
						>
							{category.title}
						</TabsTrigger>
					))}
				</TabsList>
			</div>

			{categories.map((category) => (
				<TabsContent key={category.id} value={category.id} className="mt-0">
					<div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 md:gap-4">
						{category.items.map((item) => (
							<ProficiencyCard
								key={item.name}
								icon={item.icon}
								name={item.name}
								score={item.score}
								maxScore={item.maxScore}
							/>
						))}
					</div>
				</TabsContent>
			))}
		</Tabs>
	);
}
