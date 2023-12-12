network_name="ddd_forum_network_integration"
container_name="ddd_forum_app"

container_id=$(docker ps --filter "network=$network_name" --filter "name=$container_name" --format "{{.ID}}")

if [ -n "$container_id" ]; then
    docker cp "$container_id:/usr/src/ddd/integration_tests_artifacts" .
    echo "Directory copied from container $container_id to the current directory."
else
    echo "Container with name $container_name and network $network_name not found."
fi