"""
Big Data Management - Apache Spark (PySpark) Task
Analyze a dataset of student information using PySpark DataFrames.
"""

import csv
import os
import shutil
import sys

# Make Spark workers use the same Python interpreter as this script
os.environ["PYSPARK_PYTHON"] = sys.executable
os.environ["PYSPARK_DRIVER_PYTHON"] = sys.executable

from pyspark.sql import SparkSession
from pyspark.sql.functions import avg, col, round as spark_round
from pyspark.sql.types import IntegerType, StringType, StructField, StructType

OUTPUT_DIR = "output/high_grades_students"
CSV_FILE = "output/high_grades_students.csv"


def main():
    # ------------------------------------------------------------------
    # 1. Create a Spark Session
    # ------------------------------------------------------------------
    spark = (
        SparkSession.builder
        .appName("StudentsAnalysis")
        .master("local[*]")
        .getOrCreate()
    )
    spark.sparkContext.setLogLevel("ERROR")
    print(f"Spark session started - Spark version {spark.version}")

    # ------------------------------------------------------------------
    # 2. Create a DataFrame containing student data
    # ------------------------------------------------------------------
    schema = StructType([
        StructField("id", IntegerType(), False),
        StructField("name", StringType(), False),
        StructField("age", IntegerType(), True),
        StructField("department", StringType(), True),
        StructField("grade", IntegerType(), True),
    ])

    data = [
        (1, "Ahmed", 20, "CS", 85),
        (2, "Sara", 21, "IT", 92),
        (3, "Omar", 22, "IS", 74),
        (4, "Mona", 20, "CS", 66),
        (5, "Youssef", 23, "IT", 88),
        (6, "Nour", 21, "IS", 95),
        (7, "Khaled", 22, "CS", 59),
        (8, "Laila", 20, "IT", 80),
        (9, "Mostafa", 21, "IS", 78),
        (10, "Hana", 22, "CS", 90),
    ]

    df = spark.createDataFrame(data, schema)

    # ------------------------------------------------------------------
    # 3. Display all records
    # ------------------------------------------------------------------
    print("\n3) All students:")
    df.show()

    # ------------------------------------------------------------------
    # 4. Display the DataFrame schema
    # ------------------------------------------------------------------
    print("4) DataFrame schema:")
    df.printSchema()

    # ------------------------------------------------------------------
    # 5. Filter students who have grades >= 80
    # ------------------------------------------------------------------
    high_grades = df.filter(col("grade") >= 80)
    print("5) Students with grade >= 80:")
    high_grades.show()

    # ------------------------------------------------------------------
    # 6. Count the total number of students
    # ------------------------------------------------------------------
    total = df.count()
    print(f"6) Total number of students: {total}")

    # ------------------------------------------------------------------
    # 7. Calculate the average grade
    # ------------------------------------------------------------------
    average = df.agg(spark_round(avg("grade"), 2).alias("average_grade")).collect()[0]["average_grade"]
    print(f"\n7) Average grade: {average}")

    # ------------------------------------------------------------------
    # 8. Display students' names and grades only
    # ------------------------------------------------------------------
    print("\n8) Names and grades:")
    df.select("name", "grade").show()

    # ------------------------------------------------------------------
    # 9. Save the filtered results into a CSV file
    # ------------------------------------------------------------------
    os.makedirs("output", exist_ok=True)
    try:
        # Spark's own CSV writer (works on Linux/Mac, and on Windows when Hadoop winutils is installed)
        high_grades.coalesce(1).write.mode("overwrite").option("header", True).csv(OUTPUT_DIR)

        # Spark writes a folder with a part-*.csv file inside it.
        # Copy that part file to a clearly named CSV for easy viewing.
        part_file = next(f for f in os.listdir(OUTPUT_DIR) if f.startswith("part-") and f.endswith(".csv"))
        shutil.copy(os.path.join(OUTPUT_DIR, part_file), CSV_FILE)
        print(f"9) Filtered results saved by Spark to '{OUTPUT_DIR}/' and '{CSV_FILE}'")
    except Exception as err:
        if "HADOOP_HOME" not in str(err):
            raise
        # On Windows without Hadoop (winutils.exe), Spark cannot write files.
        # Collect the filtered rows from the DataFrame and write them with Python's csv module.
        with open(CSV_FILE, "w", newline="", encoding="utf-8") as f:
            writer = csv.writer(f)
            writer.writerow(high_grades.columns)
            writer.writerows(row for row in high_grades.collect())
        print(f"9) Filtered results saved to '{CSV_FILE}' (Windows without Hadoop: written from the collected DataFrame)")

    spark.stop()


if __name__ == "__main__":
    main()
