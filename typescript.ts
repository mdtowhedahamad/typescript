type Commit = {
  message: string;
  timestamp: Date;
};

class Branch {
  name: string;
  commits: Commit[] = [];

  constructor(name: string) {
    this.name = name;
  }

  pushCommit(message: string) {
    const commit: Commit = {
      message,
      timestamp: new Date(),
    };
    this.commits.push(commit);
    console.log(
      `✅ Pushed to branch '${
        this.name
      }': "${message}" at ${commit.timestamp.toLocaleString()}`
    );
  }

  logHistory() {
    console.log(`\n📜 Commit History for '${this.name}':`);
    this.commits.forEach((commit, index) => {
      console.log(
        `${index + 1}. ${
          commit.message
        } (${commit.timestamp.toLocaleTimeString()})`
      );
    });
  }
}

// Simulate usage
const devBranch = new Branch("feature/user-login");

devBranch.pushCommit("Initialize login form");
devBranch.pushCommit("Add validation logic");
devBranch.pushCommit("Fix error message bug");

devBranch.logHistory();
