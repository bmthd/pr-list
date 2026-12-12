import Link from "next/link";
import { Footer } from "@/app/(dashboard)/footer";
import { env } from "@/config";
import { getUserPRStats } from "@/repositories/github-repository";
import { Box, Card, Grid, GridItem, Heading, HStack, Icon, Stat, Text, VStack } from "@/ui";
import { GithubAvatar } from "./github-avatar";
import { ContributedOrganizations } from "./organization-list";

export const revalidate = 3600; // Revalidate every hour

// Yamada UI no longer ships brand icons, so render the GitHub mark inline.
function GithubIcon() {
	return (
		<Icon w={8} h={8} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
			{/* biome-ignore lint/plugin: SVG path has no Yamada UI equivalent */}
			<path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
		</Icon>
	);
}

export default function Layout({ children }: LayoutProps<"/">) {
	return (
		<Box minH="100vh" bg="gray.50" color="gray.800" display="flex" flexDirection="column">
			<NavigationHeader />

			<Grid
				templateColumns={{ base: "sm 1fr", lg: "1fr" }}
				gap={8}
				mx="auto"
				w="full"
				maxW="7xl"
				px={4}
				py={8}
				flex="1"
			>
				<GridItem>
					<VStack gap={6}>
						<UserProfileSummary />
						<ContributedOrganizations />
					</VStack>
				</GridItem>

				<GridItem minW={0}>{children}</GridItem>
			</Grid>

			<Footer />
		</Box>
	);
}

function NavigationHeader() {
	const username = env.NEXT_PUBLIC_GITHUB_USERNAME;

	return (
		<Box as="header" bg="sky.950" color="white" px={6} py={4} shadow="md">
			<HStack justify="space-between" align="center">
				<Link href="/">
					<HStack gap={3}>
						<GithubIcon />
						<Heading as="h1" size="lg" fontWeight="bold" letterSpacing="tight">
							My Contribution Dashboard
						</Heading>
					</HStack>
				</Link>
				<HStack gap={4}>
					<HStack gap={2}>
						<GithubAvatar username={username} size="sm" borderWidth="1px" borderColor="gray.600" />
						<Text fontSize="sm" fontWeight="medium">
							{username}
						</Text>
					</HStack>
				</HStack>
			</HStack>
		</Box>
	);
}

async function UserProfileSummary() {
	const username = env.NEXT_PUBLIC_GITHUB_USERNAME;
	const stats = await getUserPRStats(username);

	return (
		<Card.Root>
			<Card.Body p={6}>
				<VStack align="center" gap={4}>
					<GithubAvatar username={username} size="xl" outline="4px solid" outlineColor="gray.100" />
					<VStack gap={1} align="center">
						<Heading size="xl" color="gray.900">
							{username}
						</Heading>
						<Text color="gray.500" fontSize="sm">
							Software Engineer
						</Text>
					</VStack>
					<Grid w="full" templateColumns="1fr 1fr" gap={2}>
						<Stat.Root>
							<Stat.Label>Total PRs</Stat.Label>
							<Stat.Value>{stats.totalCount}</Stat.Value>
						</Stat.Root>
						<Stat.Root>
							<Stat.Label>Merged PRs</Stat.Label>
							<Stat.Value color="green.600">{stats.mergedCount}</Stat.Value>
						</Stat.Root>
					</Grid>
				</VStack>
			</Card.Body>
		</Card.Root>
	);
}
