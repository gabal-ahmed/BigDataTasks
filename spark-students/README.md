# Apache Spark (PySpark) - Students Analysis

Analyze a dataset of student information with **PySpark DataFrames**.

## Run

Requirements: Python 3.9+ and Java 8/11/17.

```bash
pip install -r requirements.txt
python students_analysis.py
```

> On Windows, Spark needs Hadoop's `winutils.exe` to write files. If it is not installed, the script
> collects the filtered DataFrame and writes the CSV with Python's `csv` module instead, so it still works.

Output: `output/high_grades_students.csv` (students with grade >= 80).

## Operations used (short explanation)

| # | Task | PySpark operation | What it does |
|---|------|-------------------|--------------|
| 1 | Create a Spark Session | `SparkSession.builder.appName(...).master("local[*]").getOrCreate()` | Entry point to Spark. `local[*]` runs Spark on this machine using all CPU cores. |
| 2 | Create a DataFrame | `spark.createDataFrame(data, schema)` | Builds a distributed table from a Python list, with a `StructType` schema (column names + types). |
| 3 | Display all records | `df.show()` | Prints the rows of the DataFrame as a table (20 rows by default). |
| 4 | Display the schema | `df.printSchema()` | Prints each column with its data type and whether it can be null. |
| 5 | Filter grade >= 80 | `df.filter(col("grade") >= 80)` | Returns a new DataFrame with only the rows that match the condition (a *transformation*). |
| 6 | Count students | `df.count()` | Returns the number of rows (an *action* that runs the job). |
| 7 | Average grade | `df.agg(avg("grade"))` | Aggregates the whole column and returns its mean (rounded to 2 decimals with `round`). |
| 8 | Names and grades only | `df.select("name", "grade")` | Keeps only the chosen columns (a projection). |
| 9 | Save to CSV | `df.coalesce(1).write.mode("overwrite").option("header", True).csv(path)` | Writes the filtered DataFrame as CSV. `coalesce(1)` puts it in one file, `header` writes column names, `overwrite` replaces old output. |

**Transformations vs actions:** `filter`, `select` and `agg` are *lazy transformations* (they only build a plan);
`show`, `count`, `collect` and `write` are *actions* that make Spark actually run the plan.

## Results

| Operation | Result |
|-----------|--------|
| Total students | 10 |
| Students with grade >= 80 | 6 (Ahmed, Sara, Youssef, Nour, Laila, Hana) |
| Average grade | 80.7 |
