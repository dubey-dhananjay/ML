export const terminology = [
  { term: 'Data', meaning: 'Information used for learning' },
  { term: 'Feature', meaning: 'Input variable (e.g. Area)' },
  { term: 'Label / Target', meaning: 'Output variable (e.g. Price)' },
  { term: 'Model', meaning: 'Learned pattern from data' },
  { term: 'Training', meaning: 'Teaching the model using data' },
  { term: 'Testing', meaning: 'Checking model performance' },
  { term: 'Prediction', meaning: 'Output from the trained model' },
];

export const mlTypes = [
  {
    id: 'supervised',
    title: 'Supervised Learning',
    icon: '🎯',
    description: 'Data contains Input + Correct Output',
    examples: ['House Price Prediction', 'Student Result Prediction'],
    algorithms: ['Linear Regression', 'Logistic Regression', 'Decision Tree', 'Random Forest'],
    color: '#6366f1',
  },
  {
    id: 'unsupervised',
    title: 'Unsupervised Learning',
    icon: '🔍',
    description: 'Only input data available — find hidden patterns',
    examples: ['Customer Segmentation', 'Grouping Similar Products'],
    algorithms: ['K-Means', 'DBSCAN'],
    color: '#8b5cf6',
  },
  {
    id: 'reinforcement',
    title: 'Reinforcement Learning',
    icon: '🏆',
    description: 'Learning by rewards and penalties',
    examples: ['Self-driving cars', 'Chess AI'],
    algorithms: ['Q-Learning', 'Policy Gradient'],
    color: '#ec4899',
  },
];

export const workflowSteps = [
  'Collect Data',
  'Clean Data',
  'Split Data',
  'Train Model',
  'Test Model',
  'Predict',
];

export const libraries = [
  { name: 'NumPy', purpose: 'Math operations', icon: '🔢' },
  { name: 'Pandas', purpose: 'Data handling', icon: '📊' },
  { name: 'Matplotlib', purpose: 'Visualization', icon: '📈' },
  { name: 'Scikit-Learn', purpose: 'Machine Learning', icon: '🤖' },
  { name: 'TensorFlow', purpose: 'Deep Learning', icon: '🧠' },
  { name: 'PyTorch', purpose: 'Deep Learning', icon: '⚡' },
];

export const algorithms = [
  {
    id: 'linear',
    title: 'Linear Regression',
    type: 'Regression',
    use: 'Predicting numbers (Salary, House Price, Sales)',
    formula: 'y = mx + c',
    code: `from sklearn.linear_model import LinearRegression

X = [[1],[2],[3],[4],[5]]
y = [10, 20, 30, 40, 50]

model = LinearRegression()
model.fit(X, y)
prediction = model.predict([[6]])
print(prediction)  # ~60.0`,
    methods: ['fit()', 'predict()', 'score()'],
  },
  {
    id: 'logistic',
    title: 'Logistic Regression',
    type: 'Classification',
    use: 'Spam/Not Spam, Pass/Fail, Disease/No Disease',
    formula: 'Sigmoid probability → class label',
    code: `from sklearn.linear_model import LogisticRegression

model = LogisticRegression()
model.fit(X_train, y_train)
prediction = model.predict(X_test)`,
    methods: ['fit()', 'predict()', 'score()'],
  },
  {
    id: 'decision-tree',
    title: 'Decision Tree',
    type: 'Classification',
    use: 'Works like a series of yes/no questions',
    formula: 'Age > 18? → Income > 30000? → Buy',
    code: `from sklearn.tree import DecisionTreeClassifier

model = DecisionTreeClassifier()
model.fit(X_train, y_train)
prediction = model.predict(X_test)`,
    methods: ['fit()', 'predict()', 'score()'],
  },
  {
    id: 'random-forest',
    title: 'Random Forest',
    type: 'Classification',
    use: 'Collection of many decision trees voting together',
    formula: 'Tree 1→Buy, Tree 2→Buy, Tree 3→No → Final: Buy',
    code: `from sklearn.ensemble import RandomForestClassifier

model = RandomForestClassifier(n_estimators=100)
model.fit(X_train, y_train)
prediction = model.predict(X_test)`,
    methods: ['n_estimators', 'max_depth', 'random_state'],
  },
  {
    id: 'kmeans',
    title: 'K-Means Clustering',
    type: 'Unsupervised',
    use: 'Groups similar data (Customer Groups)',
    formula: 'Minimize distance to cluster centroids',
    code: `from sklearn.cluster import KMeans

model = KMeans(n_clusters=3)
model.fit(X)
labels = model.labels_`,
    methods: ['fit()', 'predict()', 'fit_predict()'],
  },
];

export const coreMethods = [
  { method: 'fit()', purpose: 'Train model' },
  { method: 'predict()', purpose: 'Predict output' },
  { method: 'score()', purpose: 'Evaluate model' },
  { method: 'fit_predict()', purpose: 'Train + Predict' },
  { method: 'transform()', purpose: 'Convert data' },
  { method: 'fit_transform()', purpose: 'Train + Convert' },
  { method: 'head()', purpose: 'First rows' },
  { method: 'describe()', purpose: 'Statistics' },
  { method: 'train_test_split()', purpose: 'Split data' },
  { method: 'accuracy_score()', purpose: 'Accuracy' },
  { method: 'confusion_matrix()', purpose: 'Classification evaluation' },
];

export const roadmap = [
  'Python Basics',
  'NumPy',
  'Pandas',
  'Matplotlib',
  'Statistics Basics',
  'Supervised Learning',
  'Unsupervised Learning',
  'Feature Engineering',
  'Model Evaluation',
  'Deep Learning',
  'NLP',
  'Generative AI',
];

export const salaryData = {
  experience: [1, 2, 3, 4, 5],
  salary: [25000, 30000, 40000, 50000, 60000],
};
