import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const dementiaTypes = [
  {
    value: "alzheimers",
    title: "Alzheimer's Disease",
    description: "The most common type of dementia, affecting memory, thinking, and behavior. Symptoms typically develop slowly and get worse over time, becoming severe enough to interfere with daily tasks.",
    content: "Key characteristics include difficulty remembering recent events, apathy, and depression. As the disease advances, symptoms can include confusion, mood and behavior changes, and trouble speaking, swallowing, and walking. It's caused by the buildup of protein plaques and tangles in the brain."
  },
  {
    value: "vascular",
    title: "Vascular Dementia",
    description: "Occurs due to brain damage from impaired blood flow to the brain, often after a stroke. Symptoms can appear suddenly or begin to develop over time.",
    content: "Symptoms vary depending on the part of the brain affected. They can include problems with reasoning, planning, judgment, memory, and other thought processes. Physical symptoms like slowed thinking and problems with balance are also common. Managing cardiovascular health is crucial for prevention and management."
  },
  {
    value: "lewy-body",
    title: "Lewy Body Dementia (LBD)",
    description: "Caused by abnormal deposits of a protein called alpha-synuclein in the brain. These deposits, called Lewy bodies, affect brain chemicals, leading to problems with thinking, movement, behavior, and mood.",
    content: "LBD is characterized by fluctuations in attention and alertness, recurrent visual hallucinations, and Parkinson-like motor symptoms such as rigidity and tremors. Sleep disturbances, particularly acting out dreams, are also a common early sign."
  },
  {
    value: "frontotemporal",
    title: "Frontotemporal Dementia (FTD)",
    description: "A group of disorders that result from progressive nerve cell loss in the brain's frontal or temporal lobes. This damage leads to changes in personality and behavior and difficulty with language.",
    content: "There are two main types. One affects behavior and personality, leading to inappropriate social behavior, loss of empathy, and lack of judgment. The other type, primary progressive aphasia, affects language skills, making it difficult to speak, write, and understand."
  },
];


export default function EducationPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
          Understanding Dementia
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Knowledge is a powerful tool. Learn about the different types of dementia, their symptoms, and progression to better understand and provide support.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Types of Dementia</CardTitle>
          <CardDescription>Click on each type to learn more.</CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {dementiaTypes.map((dementia) => (
              <AccordionItem key={dementia.value} value={dementia.value}>
                <AccordionTrigger className="text-lg font-semibold font-headline text-left">
                  {dementia.title}
                </AccordionTrigger>
                <AccordionContent className="space-y-2 text-base">
                   <p className="text-muted-foreground">{dementia.description}</p>
                   <p>{dementia.content}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
