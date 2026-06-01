import {
  curriculum,
  type Capstone,
  type Lesson,
  type Track,
} from "@/lib/curriculum";

export type LessonKind = "beginner" | "topic" | "lesson" | "lab" | "project" | "assessment" | "capstone" | "module";

export type QuizQuestion = {
  question: string;
  options: string[];
  answer: string;
};

export type LearningItem = {
  id: string;
  trackId: string;
  trackTitle: string;
  moduleSlug: string;
  moduleTitle: string;
  slug: string;
  title: string;
  kind: LessonKind;
  level: string;
  summary: string;
  route: string;
  estimatedHours: number;
  sourceLessonId?: string;
};

export type LessonPageContent = LearningItem & {
  beginnerExplanation: string;
  detailedExplanation: string;
  dataEngineeringImportance: string;
  realWorldExamples: string[];
  diagramSteps: string[];
  codeLanguage: string;
  codeExample: string;
  tutorialSteps: string[];
  exercises: string[];
  practiceQuestions: string[];
  quiz: QuizQuestion[];
  interviewQuestions: string[];
  commonMistakes: string[];
  tableOfContents: Array<{ id: string; title: string }>;
};

type BeginnerSeed = {
  title: string;
  trackId: string;
  slug: string;
  summary: string;
  level?: string;
  hours?: number;
};

type SupplementalSeed = BeginnerSeed & {
  kind?: LessonKind;
  moduleSlug?: string;
  moduleTitle?: string;
};

export type LearningModule = {
  trackId: string;
  trackTitle: string;
  moduleSlug: string;
  moduleTitle: string;
  route: string;
  level: string;
  estimatedHours: number;
  itemCount: number;
  lessons: LearningItem[];
};

export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const beginnerSeeds: BeginnerSeed[] = [
  { title: "What is a Computer?", trackId: "foundations", slug: "what-is-a-computer", summary: "Understand the machine that stores, processes, and moves data." },
  { title: "What is Data?", trackId: "foundations", slug: "what-is-data", summary: "Learn how facts become usable information in data systems." },
  { title: "What is Programming?", trackId: "python-mastery", slug: "what-is-programming", summary: "Programming is the act of giving precise instructions to a computer." },
  { title: "What is an Operating System?", trackId: "foundations", slug: "operating-systems", summary: "An operating system manages files, memory, processes, devices, and users." },
  { title: "What is Linux?", trackId: "foundations", slug: "linux", summary: "Linux is the operating system family behind many servers and data platforms." },
  { title: "What is the Command Line?", trackId: "foundations", slug: "command-line", summary: "The command line lets engineers automate work with text commands." },
  { title: "What is a File?", trackId: "foundations", slug: "files", summary: "Files are named containers for data, code, logs, configs, and outputs." },
  { title: "What is a Database?", trackId: "databases", slug: "what-is-a-database", summary: "A database stores data so it can be queried, updated, secured, and trusted." },
  { title: "What is a Relational Database?", trackId: "databases", slug: "relational-databases", summary: "Relational databases organize data into tables linked by keys." },
  { title: "What is NoSQL?", trackId: "databases", slug: "nosql", summary: "NoSQL databases use document, key-value, wide-column, or search models." },
  { title: "What is SQL?", trackId: "sql-mastery", slug: "sql", summary: "SQL is the language used to query and transform relational data." },
  { title: "What is a Query?", trackId: "sql-mastery", slug: "queries", summary: "A query asks a database to return or change data." },
  { title: "What is a Join?", trackId: "sql-mastery", slug: "joins", summary: "Joins combine rows from related tables." },
  { title: "What is an Index?", trackId: "sql-mastery", slug: "indexing", summary: "Indexes help databases find rows faster." },
  { title: "What is Python?", trackId: "python-mastery", slug: "python", summary: "Python is a general-purpose language widely used for data work." },
  { title: "What is a Python Function?", trackId: "python-mastery", slug: "python-functions", summary: "Functions package reusable logic with inputs and outputs." },
  { title: "What is Testing?", trackId: "python-mastery", slug: "testing", summary: "Testing proves code behaves correctly before production." },
  { title: "What is Logging?", trackId: "python-mastery", slug: "logging", summary: "Logging records what code did so teams can debug and operate systems." },
  { title: "What is Excel?", trackId: "analytics-engineering", slug: "excel", summary: "Excel is a spreadsheet tool for tabular analysis, formulas, and quick models." },
  { title: "What is Business Intelligence?", trackId: "analytics-engineering", slug: "business-intelligence", summary: "BI turns curated data into dashboards, metrics, and decisions." },
  { title: "What is Power BI?", trackId: "analytics-engineering", slug: "power-bi", summary: "Power BI is Microsoft's BI platform for reports, semantic models, and dashboards." },
  { title: "What is ETL?", trackId: "de-fundamentals", slug: "etl", summary: "ETL extracts, transforms, and loads data into a target system." },
  { title: "What is ELT?", trackId: "de-fundamentals", slug: "elt", summary: "ELT loads data first, then transforms it inside a warehouse or lakehouse." },
  { title: "What is a Data Pipeline?", trackId: "de-fundamentals", slug: "data-pipelines", summary: "A data pipeline moves data through repeatable steps from source to use." },
  { title: "What is Data Engineering?", trackId: "de-fundamentals", slug: "data-engineering", summary: "Data engineering builds the systems that make data available and reliable." },
  { title: "What is Data Quality?", trackId: "de-fundamentals", slug: "data-quality", summary: "Data quality checks whether data is accurate, complete, fresh, and usable." },
  { title: "What is a Data Contract?", trackId: "de-fundamentals", slug: "data-contracts", summary: "A data contract defines the schema and expectations producers must honor." },
  { title: "What is Data Lineage?", trackId: "de-fundamentals", slug: "data-lineage", summary: "Lineage shows where data came from and how it changed." },
  { title: "What is Data Observability?", trackId: "observability", slug: "data-observability", summary: "Observability monitors data health and pipeline behavior." },
  { title: "What is Data Governance?", trackId: "governance", slug: "data-governance", summary: "Governance defines rules for ownership, access, quality, and compliance." },
  { title: "What is a Data Warehouse?", trackId: "warehousing", slug: "data-warehouse", summary: "A warehouse stores structured analytical data for reporting and analysis." },
  { title: "What is a Data Lake?", trackId: "warehousing", slug: "data-lake", summary: "A data lake stores raw and curated data in low-cost object storage." },
  { title: "What is a Lakehouse?", trackId: "warehousing", slug: "lakehouse", summary: "A lakehouse combines data lake storage with warehouse reliability features." },
  { title: "What is a Data Mart?", trackId: "warehousing", slug: "data-marts", summary: "A data mart serves a focused business domain or analytics use case." },
  { title: "What is Incremental Loading?", trackId: "cdc-incremental", slug: "incremental-loading", summary: "Incremental loading processes only new or changed records." },
  { title: "What is CDC?", trackId: "cdc-incremental", slug: "cdc", summary: "Change Data Capture captures inserts, updates, and deletes from source systems." },
  { title: "What is a Watermark?", trackId: "cdc-incremental", slug: "watermarking", summary: "A watermark records how far a pipeline has safely processed." },
  { title: "What is Idempotency?", trackId: "cdc-incremental", slug: "idempotency", summary: "Idempotent jobs can run more than once without corrupting results." },
  { title: "What is Apache Spark?", trackId: "spark", slug: "apache-spark", summary: "Spark is a distributed engine for large-scale batch and streaming data." },
  { title: "What is PySpark?", trackId: "spark", slug: "pyspark", summary: "PySpark is Spark's Python API for distributed data processing." },
  { title: "What is Delta Lake?", trackId: "open-table-formats", slug: "delta-lake", summary: "Delta Lake adds transactions, schema enforcement, and time travel to data lakes." },
  { title: "What is Apache Iceberg?", trackId: "open-table-formats", slug: "apache-iceberg", summary: "Iceberg is an open table format with snapshots and partition evolution." },
  { title: "What is Apache Hudi?", trackId: "open-table-formats", slug: "apache-hudi", summary: "Hudi is an open table format optimized for upserts and incremental reads." },
  { title: "What is Kafka?", trackId: "streaming", slug: "kafka", summary: "Kafka is a distributed event log for streaming data." },
  { title: "What is Stream Processing?", trackId: "streaming", slug: "stream-processing", summary: "Stream processing computes continuously as events arrive." },
  { title: "What is Event-Driven Architecture?", trackId: "streaming", slug: "event-driven-architecture", summary: "Event-driven systems communicate through business events." },
  { title: "What is Airflow?", trackId: "orchestration", slug: "airflow", summary: "Airflow schedules and monitors workflow DAGs." },
  { title: "What is Dagster?", trackId: "orchestration", slug: "dagster", summary: "Dagster orchestrates data assets and pipelines." },
  { title: "What is Prefect?", trackId: "orchestration", slug: "prefect", summary: "Prefect builds and schedules Pythonic workflows." },
  { title: "What is dbt?", trackId: "modern-data-stack", slug: "dbt", summary: "dbt manages SQL transformations, tests, docs, and model lineage." },
  { title: "What is Snowflake?", trackId: "modern-data-stack", slug: "snowflake", summary: "Snowflake is a cloud data warehouse and data platform." },
  { title: "What is Databricks?", trackId: "modern-data-stack", slug: "databricks", summary: "Databricks is a lakehouse platform built around Spark, notebooks, and Delta." },
  { title: "What is Microsoft Fabric?", trackId: "fabric", slug: "microsoft-fabric", summary: "Fabric is Microsoft's unified analytics platform with OneLake, pipelines, lakehouse, warehouse, and BI." },
  { title: "What is OneLake?", trackId: "fabric", slug: "onelake", summary: "OneLake is Fabric's unified data lake storage layer." },
  { title: "What is BigQuery?", trackId: "gcp", slug: "bigquery", summary: "BigQuery is Google's serverless analytical data warehouse." },
  { title: "What is Azure Data Factory?", trackId: "azure", slug: "azure-data-factory", summary: "Azure Data Factory builds cloud data integration pipelines." },
  { title: "What is Amazon S3?", trackId: "aws", slug: "s3", summary: "S3 is AWS object storage commonly used for data lakes." },
  { title: "What is Docker?", trackId: "devops", slug: "docker", summary: "Docker packages apps and dependencies into portable containers." },
  { title: "What is Kubernetes?", trackId: "devops", slug: "kubernetes", summary: "Kubernetes runs and manages containers across clusters." },
  { title: "What is Terraform?", trackId: "devops", slug: "terraform", summary: "Terraform defines cloud infrastructure as code." },
  { title: "What is a Vector Database?", trackId: "ai-data-engineering", slug: "vector-databases", summary: "Vector databases store embeddings for similarity search." },
  { title: "What is RAG?", trackId: "ai-data-engineering", slug: "rag-pipelines", summary: "Retrieval-Augmented Generation uses retrieved data to ground AI answers." }
];

const supplementalSeeds: SupplementalSeed[] = [
  { title: "SELECT Basics", trackId: "sql-mastery", slug: "select-basics", summary: "Learn how SELECT chooses columns and expressions from a table.", moduleSlug: "sql-basics", moduleTitle: "SQL Basics" },
  { title: "WHERE Filtering", trackId: "sql-mastery", slug: "where-filtering", summary: "Use WHERE to return only rows that match a condition.", moduleSlug: "sql-basics", moduleTitle: "SQL Basics" },
  { title: "ORDER BY Sorting", trackId: "sql-mastery", slug: "order-by-sorting", summary: "Sort query results in a stable and readable way.", moduleSlug: "sql-basics", moduleTitle: "SQL Basics" },
  { title: "GROUP BY Aggregation", trackId: "sql-mastery", slug: "group-by-aggregation", summary: "Summarize rows into grouped metrics.", moduleSlug: "sql-basics", moduleTitle: "SQL Basics" },
  { title: "HAVING Filters", trackId: "sql-mastery", slug: "having-filters", summary: "Filter grouped results after aggregation.", moduleSlug: "sql-basics", moduleTitle: "SQL Basics" },
  { title: "INNER JOIN", trackId: "sql-mastery", slug: "inner-join", summary: "Return matching rows from two related tables.", moduleSlug: "sql-joins", moduleTitle: "SQL Joins" },
  { title: "LEFT JOIN", trackId: "sql-mastery", slug: "left-join", summary: "Keep all rows from one table while matching optional rows from another.", moduleSlug: "sql-joins", moduleTitle: "SQL Joins" },
  { title: "FULL OUTER JOIN", trackId: "sql-mastery", slug: "full-outer-join", summary: "Keep matched and unmatched rows from both sides.", moduleSlug: "sql-joins", moduleTitle: "SQL Joins" },
  { title: "Subqueries", trackId: "sql-mastery", slug: "subqueries", summary: "Use a query inside another query to break logic into smaller pieces.", moduleSlug: "sql-intermediate", moduleTitle: "SQL Intermediate" },
  { title: "Common Table Expressions", trackId: "sql-mastery", slug: "common-table-expressions", summary: "Use CTEs to name intermediate query steps.", moduleSlug: "sql-intermediate", moduleTitle: "SQL Intermediate" },
  { title: "Recursive CTEs", trackId: "sql-mastery", slug: "recursive-ctes", summary: "Query hierarchies and repeated relationships.", moduleSlug: "sql-advanced", moduleTitle: "SQL Advanced" },
  { title: "Window Function Basics", trackId: "sql-mastery", slug: "window-function-basics", summary: "Calculate rankings, running totals, and comparisons across rows.", moduleSlug: "sql-advanced", moduleTitle: "SQL Advanced" },
  { title: "ROW_NUMBER and RANK", trackId: "sql-mastery", slug: "row-number-and-rank", summary: "Assign ordered positions inside partitions.", moduleSlug: "sql-advanced", moduleTitle: "SQL Advanced" },
  { title: "LAG and LEAD", trackId: "sql-mastery", slug: "lag-and-lead", summary: "Compare each row to a previous or next row.", moduleSlug: "sql-advanced", moduleTitle: "SQL Advanced" },
  { title: "Query Execution Plans", trackId: "sql-mastery", slug: "query-execution-plans", summary: "Read how the database plans to execute SQL.", moduleSlug: "sql-performance", moduleTitle: "SQL Performance" },
  { title: "Index Design", trackId: "sql-mastery", slug: "index-design", summary: "Design indexes that speed up reads without harming writes too much.", moduleSlug: "sql-performance", moduleTitle: "SQL Performance" },
  { title: "Table Partitioning", trackId: "sql-mastery", slug: "table-partitioning", summary: "Split large tables into manageable physical parts.", moduleSlug: "sql-performance", moduleTitle: "SQL Performance" },
  { title: "Materialized Views", trackId: "sql-mastery", slug: "materialized-views", summary: "Store precomputed query results for faster reads.", moduleSlug: "sql-performance", moduleTitle: "SQL Performance" },
  { title: "Transactions", trackId: "sql-mastery", slug: "transactions", summary: "Group database changes so they succeed or fail together.", moduleSlug: "sql-transactions", moduleTitle: "SQL Transactions" },
  { title: "ACID Properties", trackId: "sql-mastery", slug: "acid-properties", summary: "Understand atomicity, consistency, isolation, and durability.", moduleSlug: "sql-transactions", moduleTitle: "SQL Transactions" },
  { title: "Locks and Blocking", trackId: "sql-mastery", slug: "locks-and-blocking", summary: "Learn how concurrent queries coordinate access to data.", moduleSlug: "sql-transactions", moduleTitle: "SQL Transactions" },
  { title: "Isolation Levels", trackId: "sql-mastery", slug: "isolation-levels", summary: "Choose the right balance between consistency and concurrency.", moduleSlug: "sql-transactions", moduleTitle: "SQL Transactions" },
  { title: "SQL Data Cleaning", trackId: "sql-mastery", slug: "sql-data-cleaning", summary: "Handle nulls, duplicates, types, and messy source data.", moduleSlug: "sql-data-engineering", moduleTitle: "SQL for Data Engineering" },
  { title: "SCD Type 2 in SQL", trackId: "sql-mastery", slug: "scd-type-2-in-sql", summary: "Track history in dimensions with effective dates and active flags.", moduleSlug: "sql-data-engineering", moduleTitle: "SQL for Data Engineering" },
  { title: "MERGE and Upserts", trackId: "sql-mastery", slug: "merge-and-upserts", summary: "Insert new rows and update existing rows safely.", moduleSlug: "sql-data-engineering", moduleTitle: "SQL for Data Engineering" },
  { title: "Python Variables and Types", trackId: "python-mastery", slug: "python-variables-and-types", summary: "Represent strings, numbers, booleans, lists, dictionaries, and dates.", moduleSlug: "python-foundations", moduleTitle: "Python Foundations" },
  { title: "Python Control Flow", trackId: "python-mastery", slug: "python-control-flow", summary: "Use if statements and loops to control program behavior.", moduleSlug: "python-foundations", moduleTitle: "Python Foundations" },
  { title: "Python Functions", trackId: "python-mastery", slug: "python-functions", summary: "Write reusable Python logic with parameters and return values.", moduleSlug: "python-foundations", moduleTitle: "Python Foundations" },
  { title: "Python Lists and Dictionaries", trackId: "python-mastery", slug: "python-lists-and-dictionaries", summary: "Use core collections to model records and batches.", moduleSlug: "python-foundations", moduleTitle: "Python Foundations" },
  { title: "Python Files and Paths", trackId: "python-mastery", slug: "python-files-and-paths", summary: "Read and write files safely using pathlib.", moduleSlug: "python-foundations", moduleTitle: "Python Foundations" },
  { title: "Python Exceptions", trackId: "python-mastery", slug: "python-exceptions", summary: "Handle expected and unexpected failures clearly.", moduleSlug: "python-production", moduleTitle: "Production Python" },
  { title: "Python Logging", trackId: "python-mastery", slug: "python-logging", summary: "Emit useful logs for debugging pipelines.", moduleSlug: "python-production", moduleTitle: "Production Python" },
  { title: "Python Unit Testing", trackId: "python-mastery", slug: "python-unit-testing", summary: "Test small units of pipeline logic.", moduleSlug: "python-production", moduleTitle: "Production Python" },
  { title: "Python Packaging", trackId: "python-mastery", slug: "python-packaging", summary: "Organize reusable data code into packages.", moduleSlug: "python-production", moduleTitle: "Production Python" },
  { title: "Python Virtual Environments", trackId: "python-mastery", slug: "python-virtual-environments", summary: "Isolate dependencies for reliable execution.", moduleSlug: "python-production", moduleTitle: "Production Python" },
  { title: "Reading CSV with Python", trackId: "python-mastery", slug: "reading-csv-with-python", summary: "Load tabular files into Python workflows.", moduleSlug: "python-data-processing", moduleTitle: "Python Data Processing" },
  { title: "Writing Parquet with Python", trackId: "python-mastery", slug: "writing-parquet-with-python", summary: "Write efficient columnar files for analytics.", moduleSlug: "python-data-processing", moduleTitle: "Python Data Processing" },
  { title: "pandas Basics", trackId: "python-mastery", slug: "pandas-basics", summary: "Use DataFrames to filter, group, join, and clean data.", moduleSlug: "python-data-processing", moduleTitle: "Python Data Processing" },
  { title: "Polars Basics", trackId: "python-mastery", slug: "polars-basics", summary: "Use fast DataFrame operations for analytical workloads.", moduleSlug: "python-data-processing", moduleTitle: "Python Data Processing" },
  { title: "PyArrow Basics", trackId: "python-mastery", slug: "pyarrow-basics", summary: "Work with Arrow tables and Parquet files.", moduleSlug: "python-data-processing", moduleTitle: "Python Data Processing" },
  { title: "Python API Extraction", trackId: "python-mastery", slug: "python-api-extraction", summary: "Call APIs, handle pagination, and persist responses.", moduleSlug: "python-ingestion", moduleTitle: "Python Ingestion" },
  { title: "Python Rate Limits", trackId: "python-mastery", slug: "python-rate-limits", summary: "Respect API limits with backoff and retry logic.", moduleSlug: "python-ingestion", moduleTitle: "Python Ingestion" },
  { title: "Python Database Connections", trackId: "python-mastery", slug: "python-database-connections", summary: "Connect Python to relational databases safely.", moduleSlug: "python-ingestion", moduleTitle: "Python Ingestion" },
  { title: "SQLAlchemy Basics", trackId: "python-mastery", slug: "sqlalchemy-basics", summary: "Use SQLAlchemy for SQL execution and database access.", moduleSlug: "python-ingestion", moduleTitle: "Python Ingestion" },
  { title: "Bulk Loading with Python", trackId: "python-mastery", slug: "bulk-loading-with-python", summary: "Load larger batches efficiently and safely.", moduleSlug: "python-ingestion", moduleTitle: "Python Ingestion" },
  { title: "Async Python for Extractors", trackId: "python-mastery", slug: "async-python-for-extractors", summary: "Use async IO for high-throughput API extraction.", moduleSlug: "python-concurrency", moduleTitle: "Python Concurrency" },
  { title: "Threading in Python", trackId: "python-mastery", slug: "threading-in-python", summary: "Use threads for IO-bound pipeline tasks.", moduleSlug: "python-concurrency", moduleTitle: "Python Concurrency" },
  { title: "Multiprocessing in Python", trackId: "python-mastery", slug: "multiprocessing-in-python", summary: "Use processes for CPU-bound transformations.", moduleSlug: "python-concurrency", moduleTitle: "Python Concurrency" },
  { title: "PySpark DataFrames", trackId: "python-mastery", slug: "pyspark-dataframes", summary: "Process distributed data with PySpark DataFrames.", moduleSlug: "python-spark", moduleTitle: "Python with Spark" },
  { title: "Testing PySpark Jobs", trackId: "python-mastery", slug: "testing-pyspark-jobs", summary: "Validate distributed transformations with small test datasets.", moduleSlug: "python-spark", moduleTitle: "Python with Spark" },
  { title: "Batch Processing", trackId: "de-fundamentals", slug: "batch-processing", summary: "Process data in scheduled groups of records.", moduleSlug: "de-core", moduleTitle: "Data Engineering Core" },
  { title: "Stream Processing", trackId: "de-fundamentals", slug: "stream-processing", summary: "Process events continuously as they arrive.", moduleSlug: "de-core", moduleTitle: "Data Engineering Core" },
  { title: "Data Pipeline Stages", trackId: "de-fundamentals", slug: "data-pipeline-stages", summary: "Understand ingest, validate, transform, serve, and monitor.", moduleSlug: "de-core", moduleTitle: "Data Engineering Core" },
  { title: "Raw, Staging, and Curated Zones", trackId: "de-fundamentals", slug: "raw-staging-curated-zones", summary: "Organize data by reliability and readiness.", moduleSlug: "de-core", moduleTitle: "Data Engineering Core" },
  { title: "Data Contracts in Practice", trackId: "de-fundamentals", slug: "data-contracts-in-practice", summary: "Define schemas, ownership, and compatibility rules.", moduleSlug: "de-quality", moduleTitle: "Data Quality and Governance" },
  { title: "Schema Evolution", trackId: "de-fundamentals", slug: "schema-evolution", summary: "Change schemas without breaking consumers.", moduleSlug: "de-quality", moduleTitle: "Data Quality and Governance" },
  { title: "Data Quality Rules", trackId: "de-fundamentals", slug: "data-quality-rules", summary: "Check completeness, uniqueness, validity, and freshness.", moduleSlug: "de-quality", moduleTitle: "Data Quality and Governance" },
  { title: "Data Catalogs", trackId: "de-fundamentals", slug: "data-catalogs", summary: "Make data assets searchable and understandable.", moduleSlug: "de-quality", moduleTitle: "Data Quality and Governance" },
  { title: "Metadata Management", trackId: "de-fundamentals", slug: "metadata-management", summary: "Track technical and business context about data.", moduleSlug: "de-quality", moduleTitle: "Data Quality and Governance" },
  { title: "Data Lineage in Practice", trackId: "de-fundamentals", slug: "data-lineage-in-practice", summary: "Trace data from source to consumer.", moduleSlug: "de-quality", moduleTitle: "Data Quality and Governance" },
  { title: "Data Pipeline Monitoring", trackId: "de-fundamentals", slug: "data-pipeline-monitoring", summary: "Observe pipeline health, delays, and failures.", moduleSlug: "de-operations", moduleTitle: "Data Engineering Operations" },
  { title: "Backfills", trackId: "de-fundamentals", slug: "backfills", summary: "Reprocess historical data safely.", moduleSlug: "de-operations", moduleTitle: "Data Engineering Operations" },
  { title: "Retries and Idempotency", trackId: "de-fundamentals", slug: "retries-and-idempotency", summary: "Recover from failures without duplicating data.", moduleSlug: "de-operations", moduleTitle: "Data Engineering Operations" },
  { title: "Pipeline SLAs and SLOs", trackId: "de-fundamentals", slug: "pipeline-slas-and-slos", summary: "Define reliability promises and targets.", moduleSlug: "de-operations", moduleTitle: "Data Engineering Operations" },
  { title: "Incident Response for Data", trackId: "de-fundamentals", slug: "incident-response-for-data", summary: "Triage, communicate, and fix data incidents.", moduleSlug: "de-operations", moduleTitle: "Data Engineering Operations" },
  { title: "Dashboard Design Basics", trackId: "analytics-engineering", slug: "dashboard-design-basics", summary: "Build dashboards that answer business questions clearly.", moduleSlug: "bi-power-bi", moduleTitle: "BI and Power BI" },
  { title: "Power BI Data Model", trackId: "analytics-engineering", slug: "power-bi-data-model", summary: "Model tables and relationships for reliable reporting.", moduleSlug: "bi-power-bi", moduleTitle: "BI and Power BI" },
  { title: "DAX Measures", trackId: "analytics-engineering", slug: "dax-measures", summary: "Create reusable calculations in Power BI.", moduleSlug: "bi-power-bi", moduleTitle: "BI and Power BI" },
  { title: "Power Query Basics", trackId: "analytics-engineering", slug: "power-query-basics", summary: "Clean and shape data before modeling.", moduleSlug: "bi-power-bi", moduleTitle: "BI and Power BI" },
  { title: "Star Schema for BI", trackId: "analytics-engineering", slug: "star-schema-for-bi", summary: "Use facts and dimensions for fast, clear reporting.", moduleSlug: "bi-power-bi", moduleTitle: "BI and Power BI" },
  { title: "Semantic Layers", trackId: "analytics-engineering", slug: "semantic-layers", summary: "Centralize metrics and business definitions.", moduleSlug: "bi-power-bi", moduleTitle: "BI and Power BI" },
  { title: "Metrics Layers", trackId: "analytics-engineering", slug: "metrics-layers", summary: "Define governed metrics that tools can reuse.", moduleSlug: "bi-power-bi", moduleTitle: "BI and Power BI" },
  { title: "Report Performance", trackId: "analytics-engineering", slug: "report-performance", summary: "Keep BI reports fast and trustworthy.", moduleSlug: "bi-power-bi", moduleTitle: "BI and Power BI" },
  { title: "BI Access Control", trackId: "analytics-engineering", slug: "bi-access-control", summary: "Protect sensitive metrics and row-level data.", moduleSlug: "bi-power-bi", moduleTitle: "BI and Power BI" },
  { title: "BI Release Management", trackId: "analytics-engineering", slug: "bi-release-management", summary: "Promote reports through dev, test, and production.", moduleSlug: "bi-power-bi", moduleTitle: "BI and Power BI" },
  { title: "AWS S3 Data Lakes", trackId: "aws", slug: "aws-s3-data-lakes", summary: "Use S3 as durable object storage for raw and curated data.", moduleSlug: "cloud-data-platforms", moduleTitle: "Cloud Data Platforms" },
  { title: "AWS Glue Basics", trackId: "aws", slug: "aws-glue-basics", summary: "Catalog and transform data with AWS Glue.", moduleSlug: "cloud-data-platforms", moduleTitle: "Cloud Data Platforms" },
  { title: "Redshift Basics", trackId: "aws", slug: "redshift-basics", summary: "Load and query analytical data in Amazon Redshift.", moduleSlug: "cloud-data-platforms", moduleTitle: "Cloud Data Platforms" },
  { title: "Azure Data Lake Storage", trackId: "azure", slug: "azure-data-lake-storage", summary: "Store lake data securely in ADLS.", moduleSlug: "cloud-data-platforms", moduleTitle: "Cloud Data Platforms" },
  { title: "Azure Synapse Basics", trackId: "azure", slug: "azure-synapse-basics", summary: "Use Synapse for analytical SQL and integration patterns.", moduleSlug: "cloud-data-platforms", moduleTitle: "Cloud Data Platforms" },
  { title: "Azure Databricks Basics", trackId: "azure", slug: "azure-databricks-basics", summary: "Run Spark lakehouse jobs on Azure Databricks.", moduleSlug: "cloud-data-platforms", moduleTitle: "Cloud Data Platforms" },
  { title: "GCP Cloud Storage", trackId: "gcp", slug: "gcp-cloud-storage", summary: "Use Google Cloud Storage as a data lake foundation.", moduleSlug: "cloud-data-platforms", moduleTitle: "Cloud Data Platforms" },
  { title: "GCP Pub/Sub Basics", trackId: "gcp", slug: "gcp-pubsub-basics", summary: "Move event data through managed messaging.", moduleSlug: "cloud-data-platforms", moduleTitle: "Cloud Data Platforms" },
  { title: "GCP Dataflow Basics", trackId: "gcp", slug: "gcp-dataflow-basics", summary: "Build Beam pipelines on Google Dataflow.", moduleSlug: "cloud-data-platforms", moduleTitle: "Cloud Data Platforms" },
  { title: "Cloud IAM for Data Engineers", trackId: "governance", slug: "cloud-iam-for-data-engineers", summary: "Control access to cloud data services safely.", moduleSlug: "cloud-data-platforms", moduleTitle: "Cloud Data Platforms" }
];

const toc = [
  { id: "beginner", title: "Beginner Explanation" },
  { id: "details", title: "Detailed Explanation" },
  { id: "why", title: "Why It Matters" },
  { id: "examples", title: "Real-World Examples" },
  { id: "diagram", title: "Diagram" },
  { id: "code", title: "Code Example" },
  { id: "tutorial", title: "Step-by-Step Tutorial" },
  { id: "exercises", title: "Exercises" },
  { id: "lab", title: "Guided Lab" },
  { id: "practice", title: "Practice Questions" },
  { id: "quiz", title: "Quiz" },
  { id: "interview", title: "Interview Questions" },
  { id: "mistakes", title: "Common Mistakes" },
  { id: "actions", title: "Notes and Completion" }
];

function trackById(trackId: string) {
  return curriculum.tracks.find((track) => track.id === trackId);
}

function normalizedTopicTitle(title: string) {
  return title
    .replace(/^What is an?\s+/i, "")
    .replace(/\?$/g, "")
    .replace(/\bData Pipelines\b/i, "Data Pipeline")
    .trim();
}

function moduleFor(
  trackId: string,
  _title: string,
  kind: LessonKind,
  overrideSlug?: string,
  overrideTitle?: string
) {
  if (overrideSlug && overrideTitle) {
    return { moduleSlug: overrideSlug, moduleTitle: overrideTitle };
  }

  if (kind === "project" || kind === "capstone") {
    return { moduleSlug: "projects", moduleTitle: "Projects" };
  }

  if (kind === "lab") {
    return { moduleSlug: "labs", moduleTitle: "Labs" };
  }

  if (kind === "assessment") {
    return { moduleSlug: "practice", moduleTitle: "Practice and Quizzes" };
  }

  if (kind === "topic") {
    return { moduleSlug: "topics", moduleTitle: "Topics" };
  }

  if (kind === "beginner") {
    return { moduleSlug: "beginner", moduleTitle: "Beginner Foundations" };
  }

  const trackModules: Record<string, { moduleSlug: string; moduleTitle: string }> = {
    foundations: { moduleSlug: "systems-foundations", moduleTitle: "Systems Foundations" },
    "sql-mastery": { moduleSlug: "sql-core", moduleTitle: "SQL Core" },
    "python-mastery": { moduleSlug: "python-core", moduleTitle: "Python Core" },
    "de-fundamentals": { moduleSlug: "data-engineering-core", moduleTitle: "Data Engineering Core" },
    "data-modeling": { moduleSlug: "modeling-core", moduleTitle: "Data Modeling Core" },
    "cdc-incremental": { moduleSlug: "incremental-loading", moduleTitle: "Incremental Loading and CDC" },
    warehousing: { moduleSlug: "warehousing-lakehouse", moduleTitle: "Warehousing and Lakehouse" },
    "big-data": { moduleSlug: "big-data-core", moduleTitle: "Big Data Core" },
    spark: { moduleSlug: "spark-core", moduleTitle: "Spark Core" },
    streaming: { moduleSlug: "streaming-core", moduleTitle: "Streaming Core" },
    orchestration: { moduleSlug: "orchestration-core", moduleTitle: "Orchestration Core" },
    "modern-data-stack": { moduleSlug: "modern-stack-core", moduleTitle: "Modern Data Stack Core" },
    observability: { moduleSlug: "observability-core", moduleTitle: "Observability Core" },
    governance: { moduleSlug: "governance-core", moduleTitle: "Governance Core" },
    devops: { moduleSlug: "devops-core", moduleTitle: "DevOps Core" },
    aws: { moduleSlug: "cloud-data-platforms", moduleTitle: "Cloud Data Platforms" },
    azure: { moduleSlug: "cloud-data-platforms", moduleTitle: "Cloud Data Platforms" },
    gcp: { moduleSlug: "cloud-data-platforms", moduleTitle: "Cloud Data Platforms" },
    fabric: { moduleSlug: "fabric-core", moduleTitle: "Microsoft Fabric Core" },
    "ai-data-engineering": { moduleSlug: "ai-data-engineering-core", moduleTitle: "AI Data Engineering Core" },
    capstones: { moduleSlug: "projects", moduleTitle: "Projects" }
  };

  return trackModules[trackId] ?? { moduleSlug: "core-concepts", moduleTitle: "Core Concepts" };
}

function routeFor(trackId: string, moduleSlug: string, slug: string, kind: LessonKind) {
  if (kind === "module") {
    return `/learn/${trackId}/${moduleSlug}`;
  }

  return `/learn/${trackId}/${moduleSlug}/${slug}`;
}

function uniquePush(items: LearningItem[], item: Omit<LearningItem, "route">) {
  const route = routeFor(item.trackId, item.moduleSlug, item.slug, item.kind);
  if (items.some((existing) => existing.route === route)) return;
  items.push({ ...item, route });
}

export function getAllLearningItems() {
  const items: LearningItem[] = [];

  for (const seed of beginnerSeeds) {
    const track = trackById(seed.trackId) ?? curriculum.tracks[0];
    const moduleInfo = moduleFor(track.id, seed.title, "beginner");
    uniquePush(items, {
      id: `beginner-${seed.trackId}-${seed.slug}`,
      trackId: track.id,
      trackTitle: track.title,
      moduleSlug: moduleInfo.moduleSlug,
      moduleTitle: moduleInfo.moduleTitle,
      slug: seed.slug,
      title: seed.title,
      kind: "beginner",
      level: seed.level ?? "Beginner",
      summary: seed.summary,
      estimatedHours: seed.hours ?? 2
    });
  }

  for (const seed of supplementalSeeds) {
    const track = trackById(seed.trackId) ?? curriculum.tracks[0];
    const kind = seed.kind ?? "lesson";
    const moduleInfo = moduleFor(track.id, seed.title, kind, seed.moduleSlug, seed.moduleTitle);
    uniquePush(items, {
      id: `seed-${track.id}-${seed.slug}`,
      trackId: track.id,
      trackTitle: track.title,
      moduleSlug: moduleInfo.moduleSlug,
      moduleTitle: moduleInfo.moduleTitle,
      slug: seed.slug,
      title: seed.title,
      kind,
      level: seed.level ?? track.level,
      summary: seed.summary,
      estimatedHours: seed.hours ?? 2
    });
  }

  for (const track of curriculum.tracks) {
    for (const domain of track.domains) {
      const moduleInfo = moduleFor(track.id, domain, "topic");
      uniquePush(items, {
        id: `topic-${track.id}-${slugify(domain)}`,
        trackId: track.id,
        trackTitle: track.title,
        moduleSlug: moduleInfo.moduleSlug,
        moduleTitle: moduleInfo.moduleTitle,
        slug: slugify(domain),
        title: domain,
        kind: "topic",
        level: track.level,
        summary: `${domain} is a core topic in ${track.title}. This lesson explains the concept, its data engineering use, and how to practice it.`,
        estimatedHours: 2
      });
    }

    for (const lesson of track.lessons) {
      const moduleInfo = moduleFor(track.id, lesson.title, "lesson");
      uniquePush(items, {
        id: lesson.id,
        trackId: track.id,
        trackTitle: track.title,
        moduleSlug: moduleInfo.moduleSlug,
        moduleTitle: moduleInfo.moduleTitle,
        slug: slugify(lesson.title),
        title: lesson.title,
        kind: "lesson",
        level: track.level,
        summary: `${lesson.title} teaches ${lesson.outputs.join(", ").toLowerCase()} through theory, implementation, and practice.`,
        estimatedHours: lesson.hours,
        sourceLessonId: lesson.id
      });
    }

    for (const project of track.projects) {
      const moduleInfo = moduleFor(track.id, project, "project");
      uniquePush(items, {
        id: `project-${track.id}-${slugify(project)}`,
        trackId: track.id,
        trackTitle: track.title,
        moduleSlug: moduleInfo.moduleSlug,
        moduleTitle: moduleInfo.moduleTitle,
        slug: slugify(project),
        title: project,
        kind: "project",
        level: track.level,
        summary: `${project} is a hands-on project for applying ${track.title} concepts in a realistic build.`,
        estimatedHours: 8
      });
    }

    for (const lab of track.labs) {
      const moduleInfo = moduleFor(track.id, lab, "lab");
      uniquePush(items, {
        id: `lab-${track.id}-${slugify(lab)}`,
        trackId: track.id,
        trackTitle: track.title,
        moduleSlug: moduleInfo.moduleSlug,
        moduleTitle: moduleInfo.moduleTitle,
        slug: slugify(lab),
        title: lab,
        kind: "lab",
        level: track.level,
        summary: `${lab} is a guided hands-on lab for practicing ${track.title} concepts with realistic data engineering checks.`,
        estimatedHours: 4
      });
    }

    for (const assessment of track.assessment) {
      const moduleInfo = moduleFor(track.id, assessment, "assessment");
      uniquePush(items, {
        id: `assessment-${track.id}-${slugify(assessment)}`,
        trackId: track.id,
        trackTitle: track.title,
        moduleSlug: moduleInfo.moduleSlug,
        moduleTitle: moduleInfo.moduleTitle,
        slug: slugify(assessment),
        title: assessment,
        kind: "assessment",
        level: track.level,
        summary: `${assessment} is a practice assessment for explaining and applying ${track.title} concepts.`,
        estimatedHours: 2
      });
    }
  }

  for (const capstone of curriculum.capstones) {
    const moduleInfo = moduleFor("capstones", capstone.title, "capstone");
    uniquePush(items, {
      id: capstone.id,
      trackId: "capstones",
      trackTitle: "Capstones",
      moduleSlug: moduleInfo.moduleSlug,
      moduleTitle: moduleInfo.moduleTitle,
      slug: slugify(capstone.title),
      title: capstone.title,
      kind: "capstone",
      level: capstone.level,
      summary: `${capstone.title} combines multiple disciplines into an end-to-end data engineering implementation.`,
      estimatedHours: capstone.hours
    });
  }

  const moduleItems = new Map<string, LearningModule>();
  for (const item of items) {
    const key = `${item.trackId}/${item.moduleSlug}`;
    const existing = moduleItems.get(key);
    if (existing) {
      existing.estimatedHours += item.estimatedHours;
      existing.itemCount += 1;
      existing.lessons.push(item);
      continue;
    }

    moduleItems.set(key, {
      trackId: item.trackId,
      trackTitle: item.trackTitle,
      moduleSlug: item.moduleSlug,
      moduleTitle: item.moduleTitle,
      route: routeFor(item.trackId, item.moduleSlug, item.moduleSlug, "module"),
      level: item.level,
      estimatedHours: item.estimatedHours,
      itemCount: 1,
      lessons: [item]
    });
  }

  for (const learningModule of moduleItems.values()) {
    uniquePush(items, {
      id: `module-${learningModule.trackId}-${learningModule.moduleSlug}`,
      trackId: learningModule.trackId,
      trackTitle: learningModule.trackTitle,
      moduleSlug: learningModule.moduleSlug,
      moduleTitle: learningModule.moduleTitle,
      slug: learningModule.moduleSlug,
      title: learningModule.moduleTitle,
      kind: "module",
      level: learningModule.level,
      summary: `${learningModule.moduleTitle} is a guided module in ${learningModule.trackTitle} with ${learningModule.itemCount} clickable lessons, labs, projects, and practice items.`,
      estimatedHours: Math.max(1, Math.round(learningModule.estimatedHours))
    });
  }

  return items;
}

export const learningItems = getAllLearningItems();

export function getLearningItem(trackId: string, slug: string) {
  return learningItems.find((item) => item.trackId === trackId && item.slug === slug);
}

export function getNestedLearningItem(trackId: string, moduleSlug: string, lessonSlug: string) {
  return learningItems.find(
    (item) =>
      item.trackId === trackId &&
      item.moduleSlug === moduleSlug &&
      item.slug === lessonSlug &&
      item.kind !== "module"
  );
}

export function getLearningItemByLessonId(lessonId: string) {
  return learningItems.find((item) => item.sourceLessonId === lessonId || item.id === lessonId);
}

export function getFirstLearningItemForTrack(trackId: string) {
  return learningItems.find((item) => item.trackId === trackId && item.kind !== "module");
}

export function getTrackItems(trackId: string) {
  return learningItems.filter((item) => item.trackId === trackId && item.kind !== "module");
}

export function getModuleItems(trackId: string, moduleSlug: string) {
  return learningItems.filter(
    (item) => item.trackId === trackId && item.moduleSlug === moduleSlug && item.kind !== "module"
  );
}

export function getTrackModules(trackId: string): LearningModule[] {
  const modules = new Map<string, LearningModule>();

  for (const item of getTrackItems(trackId)) {
    const key = `${item.trackId}/${item.moduleSlug}`;
    const existing = modules.get(key);
    if (existing) {
      existing.estimatedHours += item.estimatedHours;
      existing.itemCount += 1;
      existing.lessons.push(item);
      continue;
    }

    const overview = learningItems.find(
      (candidate) =>
        candidate.trackId === item.trackId &&
        candidate.kind === "module" &&
        candidate.moduleSlug === item.moduleSlug
    );

    modules.set(key, {
      trackId: item.trackId,
      trackTitle: item.trackTitle,
      moduleSlug: item.moduleSlug,
      moduleTitle: item.moduleTitle,
      route: overview?.route ?? routeFor(item.trackId, item.moduleSlug, item.moduleSlug, "module"),
      level: item.level,
      estimatedHours: item.estimatedHours,
      itemCount: 1,
      lessons: [item]
    });
  }

  return Array.from(modules.values());
}

export function getModuleOverview(trackId: string, moduleSlug: string) {
  return learningItems.find(
    (item) => item.trackId === trackId && item.kind === "module" && item.moduleSlug === moduleSlug
  );
}

export function getLearningPath(trackId: string, title: string) {
  const slug = slugify(title);
  const exact = learningItems.find((item) => item.trackId === trackId && item.slug === slug);
  if (exact) return exact.route;

  const byTitle = learningItems.find(
    (item) =>
      item.trackId === trackId &&
      normalizedTopicTitle(item.title).toLowerCase() === normalizedTopicTitle(title).toLowerCase()
  );
  if (byTitle) return byTitle.route;

  const moduleInfo = moduleFor(trackId, title, "topic");
  return routeFor(trackId, moduleInfo.moduleSlug, slug, "topic");
}

export function getPreviousNext(item: LearningItem) {
  const orderedItems = learningItems.filter((candidate) => candidate.kind !== "module");
  const index = orderedItems.findIndex((candidate) => candidate.route === item.route);
  return {
    previous: index > 0 ? orderedItems[index - 1] : undefined,
    next: index >= 0 && index < orderedItems.length - 1 ? orderedItems[index + 1] : undefined
  };
}

export function getCurriculumTree() {
  return [
    ...curriculum.tracks.map((track) => ({
      track,
      items: learningItems.filter((item) => item.trackId === track.id)
    })),
    {
      track: {
        id: "capstones",
        title: "Capstones",
        level: "Enterprise",
        estimatedHours: curriculum.capstones.reduce((sum, capstone) => sum + capstone.hours, 0),
        mission: "End-to-end mastery projects.",
        domains: [],
        tools: [],
        lessons: [],
        labs: [],
        projects: [],
        assessment: []
      } satisfies Track,
      items: learningItems.filter((item) => item.trackId === "capstones")
    }
  ];
}

const cloudTrackIds = new Set(["aws", "azure", "gcp", "fabric", "modern-data-stack"]);

export function getContentStats() {
  const contentItems = learningItems.filter((item) => item.kind !== "module");

  return {
    beginnerLessons: contentItems.filter((item) => item.kind === "beginner").length,
    sqlLessons: contentItems.filter((item) => item.trackId === "sql-mastery").length,
    pythonLessons: contentItems.filter((item) => item.trackId === "python-mastery").length,
    etlDataEngineeringLessons: contentItems.filter(
      (item) =>
        item.trackId === "de-fundamentals" ||
        /(etl|elt|pipeline|data engineering|data quality|contract|lineage|observability|incremental|cdc|warehouse|lakehouse)/i.test(
          item.title
        )
    ).length,
    biPowerBiLessons: contentItems.filter(
      (item) => item.trackId === "analytics-engineering" || /(bi|power bi|dashboard|dax|semantic|metric)/i.test(item.title)
    ).length,
    cloudLessons: contentItems.filter(
      (item) =>
        cloudTrackIds.has(item.trackId) ||
        /(aws|azure|gcp|cloud|s3|bigquery|redshift|synapse|fabric|databricks|snowflake)/i.test(item.title)
    ).length,
    projectGuides: contentItems.filter((item) => item.kind === "project" || item.kind === "capstone").length,
    labs: contentItems.filter((item) => item.kind === "lab").length,
    quizzes: Math.min(20, contentItems.length),
    totalLessons: contentItems.length,
    modules: learningItems.filter((item) => item.kind === "module").length
  };
}

export const featuredQuizItems = learningItems.filter((item) => item.kind !== "module").slice(0, 20);

export const featuredLabItems = learningItems.filter((item) => item.kind === "lab").slice(0, 20);

export const featuredProjectItems = learningItems
  .filter((item) => item.kind === "project" || item.kind === "capstone")
  .slice(0, 12);

function contentFamily(title: string) {
  const text = title.toLowerCase();
  if (/(sql|query|join|index|warehouse|snowflake|bigquery|fabric warehouse)/.test(text)) return "sql";
  if (/(python|pyspark|spark|databricks|programming|function)/.test(text)) return "python";
  if (/(linux|command|bash|file|operating system|computer|network|http|api|git)/.test(text)) return "systems";
  if (/(kafka|stream|cdc|incremental|watermark|idempotency|event)/.test(text)) return "streaming";
  if (/(airflow|dagster|prefect|orchestration|workflow)/.test(text)) return "orchestration";
  if (/(dbt|analytics|excel|power bi|business intelligence|semantic|metric)/.test(text)) return "analytics";
  if (/(docker|kubernetes|terraform|devops|ci\/cd|github actions|jenkins)/.test(text)) return "devops";
  if (/(governance|security|gdpr|hipaa|access|encryption|compliance)/.test(text)) return "governance";
  if (/(rag|vector|ai|feature|mlops)/.test(text)) return "ai";
  return "data";
}

function diagramStepsFor(family: string, title: string) {
  if (family === "systems") return ["User or process", title, "Files and memory", "Network or disk", "Logs and monitoring"];
  if (family === "sql") return ["Source tables", "SQL logic", "Optimized execution", "Modeled result", "Dashboard or application"];
  if (family === "python") return ["Input data", "Python function", "Validation", "Transformed output", "Tests and logs"];
  if (family === "streaming") return ["Source change", "Event log", "Processor", "State or table", "Consumer"];
  if (family === "orchestration") return ["Schedule", "Task graph", "Retries", "Backfill", "Alerts"];
  if (family === "analytics") return ["Curated data", "Metric model", "Semantic layer", "Report", "Decision"];
  if (family === "devops") return ["Code", "Build artifact", "Environment", "Deployment", "Health checks"];
  if (family === "ai") return ["Raw knowledge", "Embeddings", "Retriever", "Model context", "Grounded answer"];
  return ["Source", "Ingest", "Store", "Transform", "Serve"];
}

function codeFor(family: string, title: string) {
  if (family === "sql") {
    return {
      language: "sql",
      code: `-- A small ${title} example\nselect\n  customer_id,\n  count(*) as order_count,\n  sum(order_amount) as revenue\nfrom orders\nwhere order_date >= current_date - interval '30 days'\ngroup by customer_id\nhaving sum(order_amount) > 1000\norder by revenue desc;`
    };
  }
  if (family === "python") {
    return {
      language: "python",
      code: `from pathlib import Path\nimport pandas as pd\n\nsource = Path(\"data/orders.csv\")\norders = pd.read_csv(source)\nclean = orders.dropna(subset=[\"order_id\", \"customer_id\"])\nsummary = clean.groupby(\"customer_id\")[\"order_amount\"].sum().reset_index()\nsummary.to_parquet(\"outputs/customer_revenue.parquet\", index=False)`
    };
  }
  if (family === "systems") {
    return {
      language: "bash",
      code: `# Inspect files, count rows, and preview data\npwd\nls -lah data\nwc -l data/orders.csv\nhead -n 5 data/orders.csv\ncurl -I https://example.com/api/orders`
    };
  }
  if (family === "streaming") {
    return {
      language: "python",
      code: `processed_ids = set()\n\nfor event in read_events(topic=\"orders\"):\n    event_id = event[\"event_id\"]\n    if event_id in processed_ids:\n        continue\n    upsert_order(event[\"payload\"])\n    processed_ids.add(event_id)\n    save_checkpoint(event[\"offset\"])`
    };
  }
  if (family === "orchestration") {
    return {
      language: "python",
      code: `from airflow.decorators import dag, task\nfrom datetime import datetime\n\n@dag(start_date=datetime(2026, 1, 1), schedule=\"@daily\", catchup=True)\ndef daily_orders_pipeline():\n    @task\n    def extract():\n        return \"raw/orders/{{ ds }}.json\"\n\n    @task\n    def transform(path: str):\n        return path.replace(\"raw\", \"silver\")\n\n    transform(extract())\n\ndaily_orders_pipeline()`
    };
  }
  if (family === "analytics") {
    return {
      language: "sql",
      code: `-- dbt-style model for a trusted metric\nselect\n  date_trunc('month', order_date) as month,\n  count(distinct customer_id) as active_customers,\n  sum(order_amount) as revenue\nfrom {{ ref('fct_orders') }}\ngroup by 1`
    };
  }
  if (family === "devops") {
    return {
      language: "yaml",
      code: `name: data-pipeline-ci\non: [push]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v5\n      - run: pip install -r requirements.txt\n      - run: pytest tests`
    };
  }
  if (family === "ai") {
    return {
      language: "python",
      code: `documents = load_documents(\"policies/\")\nchunks = split_into_chunks(documents, size=800)\nembeddings = embed(chunks)\nvector_index.upsert(chunks, embeddings)\nanswer = generate_answer(question, context=vector_index.search(question, top_k=5))`
    };
  }
  return {
    language: "text",
    code: `Source data -> validation -> storage -> transformation -> quality checks -> serving layer -> monitoring`
  };
}

function realWorldExamples(title: string, family: string) {
  const topic = normalizedTopicTitle(title);
  if (family === "systems") {
    return [
      `A data engineer uses ${topic} knowledge to debug failed jobs on a cloud VM.`,
      `Pipeline logs, config files, and command-line tools help identify why a file did not arrive.`,
      `Understanding the system makes incidents faster to diagnose and easier to prevent.`
    ];
  }
  if (family === "sql") {
    return [
      `An analytics team uses ${topic} to calculate trusted revenue metrics.`,
      `A warehouse model turns raw orders and customer records into clean reporting tables.`,
      `Performance tuning keeps dashboards fast even as the data grows.`
    ];
  }
  if (family === "streaming") {
    return [
      `A payments platform uses ${topic} to reflect updates in near real time.`,
      `A replay-safe design lets the team recover from a failed consumer without duplicate rows.`,
      `Monitoring lag protects downstream dashboards and alerts.`
    ];
  }
  return [
    `A data team applies ${topic} when moving data from source systems into trusted analytical models.`,
    `The concept appears in production runbooks, design reviews, and incident response.`,
    `Mastering it helps you explain tradeoffs clearly to engineers, analysts, and business partners.`
  ];
}

function tutorialSteps(title: string) {
  const topic = normalizedTopicTitle(title);
  return [
    `Define ${topic} in one sentence and write down what problem it solves.`,
    "Identify the source data, system boundary, owner, and expected output.",
    "Create a tiny example with five rows or one small file so the concept is visible.",
    "Run the example and record what changed at each step.",
    "Add one failure case, such as missing data, duplicate data, bad schema, or late arrival.",
    "Write the production checklist: quality checks, monitoring, access control, and rollback plan."
  ];
}

function exercises(title: string) {
  const topic = normalizedTopicTitle(title);
  return [
    `Draw a simple diagram showing where ${topic} fits in a data platform.`,
    `Create a small example dataset and apply ${topic} to it.`,
    "Write three data quality checks that would catch common failures.",
    "Explain the concept to a beginner in five sentences.",
    "List one cost tradeoff, one reliability tradeoff, and one security tradeoff."
  ];
}

function quiz(title: string): QuizQuestion[] {
  const topic = normalizedTopicTitle(title);
  return [
    {
      question: `What is the main purpose of ${topic}?`,
      options: ["To make data reliable and useful", "To delete old data", "To replace all databases", "To avoid documentation"],
      answer: "To make data reliable and useful"
    },
    {
      question: `Which question should you ask before using ${topic} in production?`,
      options: ["What can fail and how will we recover?", "Can we skip testing?", "Can we remove monitoring?", "Can we ignore users?"],
      answer: "What can fail and how will we recover?"
    },
    {
      question: `Why do data engineers document ${topic}?`,
      options: ["So others can operate, review, and trust the system", "Only to make code longer", "To hide assumptions", "To avoid ownership"],
      answer: "So others can operate, review, and trust the system"
    }
  ];
}

function contentFor(item: LearningItem): LessonPageContent {
  const family = contentFamily(item.title);
  const topic = normalizedTopicTitle(item.title);
  const code = codeFor(family, item.title);

  return {
    ...item,
    beginnerExplanation: `${topic} is a building block in data engineering. At a beginner level, think of it as a way to make data easier to store, move, understand, or trust. You do not need to memorize jargon first. Start by asking what goes in, what happens to it, what comes out, and who depends on the result.`,
    detailedExplanation: `${topic} becomes important when data systems grow beyond one person and one file. A production data platform needs clear inputs, repeatable processing, quality checks, ownership, security, monitoring, and recovery. This lesson connects the concept to those responsibilities. You should learn the vocabulary, then practice the mechanics, then reason about failure modes and tradeoffs.`,
    dataEngineeringImportance: `Data engineers use ${topic} to build reliable paths from raw source data to business-ready data products. If this concept is weak, pipelines can become slow, expensive, hard to debug, or untrustworthy. If it is strong, teams can automate work, explain lineage, recover from failures, and serve analysts, applications, and AI systems with confidence.`,
    realWorldExamples: realWorldExamples(item.title, family),
    diagramSteps: diagramStepsFor(family, topic),
    codeLanguage: code.language,
    codeExample: code.code,
    tutorialSteps: tutorialSteps(item.title),
    exercises: exercises(item.title),
    practiceQuestions: [
      `Explain ${topic} to someone who knows Excel but not data engineering.`,
      `What are the inputs, outputs, and failure modes for ${topic}?`,
      `How would you monitor ${topic} in production?`,
      `What security or governance concern appears with ${topic}?`
    ],
    quiz: quiz(item.title),
    interviewQuestions: [
      `What is ${topic}, and why does it matter in data engineering?`,
      `Describe a production incident that could happen when ${topic} is misunderstood.`,
      `How would you design a small lab to prove you understand ${topic}?`,
      `What tradeoffs would you explain to a senior engineer before choosing this approach?`
    ],
    commonMistakes: [
      "Learning the definition but never building a small working example.",
      "Ignoring data quality, monitoring, ownership, and recovery.",
      "Assuming the happy path is enough for production.",
      "Skipping documentation of assumptions and edge cases.",
      "Treating tools as the goal instead of understanding the underlying data flow."
    ],
    tableOfContents: toc
  };
}

export function getLessonPageContent(trackId: string, slug: string, moduleSlug?: string) {
  const item = moduleSlug ? getNestedLearningItem(trackId, moduleSlug, slug) : getLearningItem(trackId, slug);
  return item ? contentFor(item) : undefined;
}

export function contentForCapstone(capstone: Capstone) {
  const item = learningItems.find((candidate) => candidate.id === capstone.id);
  return item ? contentFor(item) : undefined;
}

export function lessonRoute(lesson: Lesson, track: Track) {
  return getLearningItemByLessonId(lesson.id)?.route ?? getLearningPath(track.id, lesson.title);
}
