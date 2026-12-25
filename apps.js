// Each app either links to an existing page or uses the shared Windows installer page.
const apps = {
  studio: {
    name: 'Studio',
    description: 'Create and edit images and videos with AI.',
    icon: 'assets/studio.png',
    url: 'https://t1kkt0kk.github.io/Prism_Studio_Releases/'
  },
  promptcodex: {
    name: 'PromptCodex',
    description: 'Save, organize and share your prompts.',
    icon: 'assets/promptcodex.png',
    repo: 'T1kkT0kk/Prism_PromptCodex_Releases',
    installerPrefix: 'Prism_PromptCodex'
  },
  porter: {
    name: 'Porter',
    description: 'Sync project files with the PRISM server.',
    icon: 'assets/porter.png',
    repo: 'T1kkT0kk/Prism_Porter_Releases',
    installerPrefix: 'PrismPorter'
  },
  scheduler: {
    name: 'Scheduler',
    description: 'Plan team schedules and assign resources.',
    icon: 'assets/scheduler.png',
    repo: 'T1kkT0kk/Prism_Scheduler_Releases',
    installerPrefix: 'Prism_Scheduler'
  }
};
