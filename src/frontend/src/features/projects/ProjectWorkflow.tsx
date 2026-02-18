import { Dispatch, SetStateAction } from 'react';
import type { WorkflowStep, ProjectDraft } from '../../App';
import NewProjectForm from './NewProjectForm';
import ProjectIngestionStep from './ProjectIngestionStep';
import ProjectCompetitorsStep from './ProjectCompetitorsStep';
import GenerateContentPanel from '../generation/GenerateContentPanel';
import ExportPackageView from '../export/ExportPackageView';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

interface ProjectWorkflowProps {
  currentStep: WorkflowStep;
  setCurrentStep: Dispatch<SetStateAction<WorkflowStep>>;
  currentProject: ProjectDraft | null;
  setCurrentProject: Dispatch<SetStateAction<ProjectDraft | null>>;
  onBackToList: () => void;
  isAuthenticated: boolean;
}

export default function ProjectWorkflow({
  currentStep,
  setCurrentStep,
  currentProject,
  setCurrentProject,
  onBackToList,
  isAuthenticated,
}: ProjectWorkflowProps) {
  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Button
        variant="ghost"
        size="sm"
        onClick={onBackToList}
        className="gap-2"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Projects
      </Button>

      {/* Step Content */}
      {currentStep === 'create' && (
        <NewProjectForm
          onNext={(project) => {
            setCurrentProject(project);
            setCurrentStep('ingestion');
          }}
        />
      )}

      {currentStep === 'ingestion' && currentProject && (
        <ProjectIngestionStep
          project={currentProject}
          onNext={(updatedProject) => {
            setCurrentProject(updatedProject);
            setCurrentStep('competitors');
          }}
          onBack={() => setCurrentStep('create')}
        />
      )}

      {currentStep === 'competitors' && currentProject && (
        <ProjectCompetitorsStep
          project={currentProject}
          onNext={(updatedProject) => {
            setCurrentProject(updatedProject);
            setCurrentStep('generation');
          }}
          onBack={() => setCurrentStep('ingestion')}
        />
      )}

      {currentStep === 'generation' && currentProject && (
        <GenerateContentPanel
          project={currentProject}
          onProjectUpdate={setCurrentProject}
          onExport={() => setCurrentStep('export')}
          isAuthenticated={isAuthenticated}
        />
      )}

      {currentStep === 'export' && currentProject && (
        <ExportPackageView
          project={currentProject}
          onBack={() => setCurrentStep('generation')}
        />
      )}
    </div>
  );
}
