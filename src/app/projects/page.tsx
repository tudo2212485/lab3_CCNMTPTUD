import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const projects = [
    {
        title: "Website Portfolio",
        description: "Website ca nhan xay dung bang Next.js va Tailwind CSS",
        tech: ["Next.js", "Tailwind CSS", "TypeScript"],
        status: "Dang phat trien",
    },
    {
        title: "Ung dung Quan ly Cong viec",
        description: "Ung dung Todo voi React va Local Storage",
        tech: ["React", "CSS Modules", "JavaScript"],
        status: "Hoan thanh",
    },
    {
        title: "API RESTful",
        description: "API quan ly san pham voi Node.js va Express",
        tech: ["Node.js", "Express", "MongoDB"],
        status: "Hoan thanh",
    },
    {
        title: "Chat Realtime",
        description: "Ung dung chat realtime voi Socket.IO",
        tech: ["React", "Socket.IO", "Node.js"],
        status: "Dang phat trien",
    },
];

export default function ProjectsPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Du an</h1>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {projects.map((project) => (
                    <Card key={project.title} className="hover:shadow-md transition-shadow">
                        <CardHeader>
                            <div className="flex items-center justify-between gap-4">
                                <CardTitle>{project.title}</CardTitle>
                                <Badge variant={project.status === "Hoan thanh" ? "default" : "secondary"}>
                                    {project.status}
                                </Badge>
                            </div>
                            <CardDescription>{project.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-2">
                                {project.tech.map((tech) => (
                                    <Badge key={tech} variant="outline">
                                        {tech}
                                    </Badge>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
