# GetQuin Clone

A full-stack financial portfolio tracking application inspired by GetQuin. This project enables users to track their investments, analyze portfolio performance, and manage assets across multiple accounts.

## Project Structure

```
getquin-clone/
├── backend/          # FastAPI backend API
├── frontend/         # React + Vite frontend
├── docs/             # Documentation
└── scripts/          # Utility scripts
```

## Tech Stack

### Backend
- **FastAPI** - Modern, fast web framework for building APIs
- **Python 3.11+** - Programming language
- **PostgreSQL** - Primary database (via SQLAlchemy)
- **Alembic** - Database migrations
- **Pydantic** - Data validation and settings management
- **Uvicorn** - ASGI server

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **React Query** - Server state management
- **React Router** - Client-side routing

## Getting Started

### Prerequisites
- Python 3.11+
- Node.js 18+
- PostgreSQL 14+
- uv (Python package manager) or pip
- pnpm (recommended) or npm

### Backend Setup

```bash
cd backend
# Using uv (recommended)
uv venv
source .venv/bin/activate
uv pip install -e ".[dev]"

# Or using pip
python -m venv .venv
source .venv/bin/activate
pip install -e ".[dev]"

# Run the development server
uvicorn app.main:app --reload
```

### Frontend Setup

```bash
cd frontend
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

## Documentation

See the [docs](./docs) folder for detailed documentation including:
- API specification
- Database schema
- Deployment guides
- Architecture decisions

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.