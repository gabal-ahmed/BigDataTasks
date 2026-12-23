import csv
import os
import sys

os.environ["PYSPARK_PYTHON"] = sys.executable
os.environ["PYSPARK_DRIVER_PYTHON"] = sys.executable

from pyspark.sql import SparkSession
from pyspark.sql.functions import avg, col, round
from pyspark.sql.types import IntegerType, StringType, StructField, StructType

spark = SparkSession.builder.appName("StudentsAnalysis").master("local[*]").getOrCreate()
spark.sparkContext.setLogLevel("ERROR")
print("Spark version:", spark.version)

schema = StructType([
    StructField("id", IntegerType(), False),
    StructField("name", StringType(), False),
    StructField("age", IntegerType(), True),
    StructField("department", StringType(), True),
    StructField("grade", IntegerType(), True),
])

students = [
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

df = spark.createDataFrame(students, schema)

print("\nAll students:")
df.show()

print("Schema:")
df.printSchema()

high = df.filter(col("grade") >= 80)
print("Students with grade >= 80:")
high.show()

print("Total students:", df.count())

average = df.agg(round(avg("grade"), 2).alias("avg_grade")).first()["avg_grade"]
print("Average grade:", average)

print("\nNames and grades:")
df.select("name", "grade").show()

try:
    high.coalesce(1).write.mode("overwrite").option("header", True).csv("output/high_grades")
    print("Saved to output/high_grades")
except Exception:
    os.makedirs("output", exist_ok=True)
    with open("output/high_grades.csv", "w", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(high.columns)
        writer.writerows(high.collect())
    print("Saved to output/high_grades.csv")

spark.stop()
