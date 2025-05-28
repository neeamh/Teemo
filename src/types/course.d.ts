export interface Course {
  _id: string;
  user: string;
  course: {
    title: string;
    description: string;
    duration: string;
    modules: Array<{
      title: string;
      description: string;
      resources: Array<{
        type: string;
        title: string;
        url: string;
      }>;
      quiz: Array<{
        question: string;
        options: string[];
        answer: string;
      }>;
    }>;
    finalProject: {
      title: string;
      description: string;
    };
  };
}