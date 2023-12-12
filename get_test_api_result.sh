container_name="ddd_forum_app"
network_name="ddd_forum_network_integration"

container_id=$(docker ps --filter "name=${container_name}" --filter "network=${network_name}" --format "{{.ID}}")

if [ -z "$container_id" ]; then
  echo "Error: Container '$container_name' not found in network '$network_name'."
  exit 1
fi

docker exec "$container_id" npm run test:api

exit_status=$?

if [ $exit_status -eq 0 ]; then
    echo "npm test:api command succeeded."
else
    echo "npm test:api command failed with exit status $exit_status."
fi