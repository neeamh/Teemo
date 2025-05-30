import AccordionItem from "@/components/ui/accordion";

export default function ModuleAccordion({module}: any) {
  
  return(
    <AccordionItem key={module.title} title={module.title}>
      <p className=" text-black">{module.description}</p>
      <h1 className="text-black font-semibold mt-2">Resources:</h1>
      <div className="space-y-1">
        {module.resources.map((res:any) => (
          <div key={res.title}>
            <a
              className="text-blue-400 hover:underline"
              href={res.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {res.title}
            </a>
          </div>
        ))}
      </div>
    </AccordionItem>
  )
  
}