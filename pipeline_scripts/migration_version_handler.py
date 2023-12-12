import os
import shutil
import re
import sys

def execute():
    file_version = sys.argv[1]
    schema_version = int(sys.argv[2])
    type = sys.argv[3] 
    
    pattern = re.compile(r'V' + re.escape(file_version) + '_' + re.escape(type) + '.sql')

    tmp_dir = "flyway/migrations/tmp"
    if not os.path.exists(tmp_dir):
        os.makedirs(tmp_dir)

    for filename in os.listdir("flyway/migrations"):
        match = pattern.match(filename)

        if match:
            new_filename = "V{}__{}.sql".format(str(schema_version + 1), type)

            src_path = os.path.join("flyway/migrations", filename)
            dest_path = os.path.join(tmp_dir, new_filename)
            shutil.copy(src_path, dest_path)

execute()