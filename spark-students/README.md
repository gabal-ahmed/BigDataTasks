# Spark Students Analysis

PySpark script that analyzes a small students dataset.

## How to run

```
pip install -r requirements.txt
python students_analysis.py
```

Needs Java installed (I used Java 8 with PySpark 3.5).

## Explanation

- **SparkSession**: the starting point of any Spark program. I used `local[*]` so it runs on my machine with all cores.
- **createDataFrame**: makes a DataFrame from a list of tuples. I gave it a schema so every column has the right type.
- **show()**: prints the rows as a table.
- **printSchema()**: prints the columns and their types.
- **filter()**: keeps only the students with grade >= 80.
- **count()**: counts the number of students (10).
- **agg(avg())**: calculates the average grade (80.7).
- **select()**: shows only the name and grade columns.
- **write.csv()**: saves the filtered students to a CSV file in the `output` folder. On Windows Spark needs Hadoop (winutils) to write files, so if that fails I write the same rows with Python's csv module.

Note: filter and select are transformations (lazy), Spark only runs them when an action like show, count or write is called.
