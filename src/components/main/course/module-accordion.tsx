import AccordionItem from "@/components/ui/accordion";
import { Module, Resource } from "@/types/course";
import ModuleQuiz from "@/components/main/course/quiz/module-quiz";

export default function ModuleAccordion({ module }: { module: Module }) {
  return (
    <AccordionItem
      className="bg-zinc-900"
      key={module.title}
      title={module.title}
    >
      <p className=" text-black">{module.description}</p>
      <h1 className="text-black font-semibold mt-2">Resources:</h1>
      <div className="space-y-1">
        {module.resources.map((resource: Resource) => (
          <div key={resource.title}>
            <a
              className="text-blue-400 hover:underline"
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {resource.title}
            </a>
          </div>
        ))}
        <div>
          <ModuleQuiz />
        </div>
      </div>
    </AccordionItem>
  );
}
