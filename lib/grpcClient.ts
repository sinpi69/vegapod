import * as grpc from "@grpc/grpc-js";
import * as protoLoader from "@grpc/proto-loader";
import path from "path";

const PROTO_PATH = path.join(process.cwd(), "lib/proto/pod.proto");

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});

const proto: any = grpc.loadPackageDefinition(packageDefinition).pod;

export const client = new proto.PodService(
  "192.168.1.100:50051", // 🔴 PUT YOUR PI IP HERE
  grpc.credentials.createInsecure()
);